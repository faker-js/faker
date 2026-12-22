// oxlint-disable jsdoc-js/require-param typescript/no-non-null-assertion unicorn/max-nested-calls
/**
 * One-off script that splits `test/modules/<module>.spec.ts` into one test file per small modular function (SMF):
 * `test/modules/<module>/<method>.spec.ts`.
 *
 * - The snapshot variants are taken from the `seededTests(faker, '<module>', ...)` call.
 * - Custom tests are taken from `describe('<method>()')` blocks (also when nested in other blocks, e.g. random seeded wrappers).
 * - `faker.<module>.<method>(...)` calls are rewritten to `fake<Module><Method>(fakerCore, ...)`.
 * - `faker.definitions` is rewritten to `fakerCore.locale`; if that is used, the `en` locale is passed to `testsFor`.
 * - Everything that does not belong to an SMF stays in `test/modules/<module>/module.spec.ts`.
 *
 * Usage: pnpm tsx scripts/temp-transform-once.ts <module>
 */
import { mkdirSync, renameSync, rmSync } from 'node:fs';
import { dirname, posix, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type {
  ArrowFunction,
  CallExpression,
  FunctionExpression,
  PropertyAccessExpression,
  Statement,
} from 'ts-morph';
import { Node, Project, SyntaxKind } from 'ts-morph';

type Fn = ArrowFunction | FunctionExpression;

interface Smf {
  method: string;
  fnName: string;
  /** Absolute path of the source file without extension. */
  sourcePath: string;
  /** File name without extension, e.g. `time-zone`. */
  fileName: string;
}

interface MethodPlan {
  captures: string[];
  bodies: string[];
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const moduleName = process.argv[2];
if (moduleName == null) {
  console.error('Usage: pnpm tsx scripts/temp-transform-once.ts <module>');
  // oxlint-disable-next-line unicorn/no-process-exit
  process.exit(1);
}

const warn = (message: string): void => console.warn(`WARN: ${message}`);
const upperFirst = (s: string): string =>
  s.charAt(0).toUpperCase() + s.slice(1);
const lowerFirst = (s: string): string =>
  s.charAt(0).toLowerCase() + s.slice(1);

const project = new Project({
  tsConfigFilePath: resolve(root, 'tsconfig.json'),
  skipAddingFilesFromTsConfig: true,
});

const specPath = resolve(root, 'test/modules', `${moduleName}.spec.ts`);
const targetDir = resolve(root, 'test/modules', moduleName);
const spec = project.addSourceFileAtPath(specPath);
project.addSourceFilesAtPaths(
  resolve(root, 'src/modules', moduleName, '*.ts').replaceAll('\\', '/')
);

// 1. Discover the SMFs of the module
const smfs = new Map<string, Smf>();
const prefix = `fake${upperFirst(moduleName)}`;
for (const file of project.getSourceFiles()) {
  if (file === spec || file.getBaseName() === 'index.ts') {
    continue;
  }

  for (const fn of file.getFunctions()) {
    const name = fn.getName();
    if (
      fn.isExported() &&
      name?.startsWith(prefix) &&
      name.length > prefix.length
    ) {
      const method = lowerFirst(name.slice(prefix.length));
      smfs.set(method, {
        method,
        fnName: name,
        sourcePath: file.getFilePath().replace(/\.ts$/, ''),
        fileName: file.getBaseNameWithoutExtension(),
      });
    }
  }
}

console.log(`Found SMFs: ${[...smfs.keys()].join(', ') || '(none)'}`);

// 2. Locate the module describe block
const moduleDescribe = spec
  .getStatements()
  .filter(Node.isExpressionStatement)
  .find((s) => {
    const call = s.getExpression();
    return (
      Node.isCallExpression(call) &&
      call.getExpression().getText() === 'describe' &&
      stringValue(call.getArguments()[0]) === moduleName
    );
  });
if (moduleDescribe == null) {
  throw new Error(
    `No top-level describe('${moduleName}') found in ${specPath}`
  );
}

const moduleCall = moduleDescribe.getExpressionIfKindOrThrow(
  SyntaxKind.CallExpression
);
const moduleBody = callbackOf(moduleCall);

function stringValue(node: Node | undefined): string | undefined {
  return node != null &&
    (Node.isStringLiteral(node) || Node.isNoSubstitutionTemplateLiteral(node))
    ? node.getLiteralValue()
    : undefined;
}

function callbackOf(call: CallExpression): Fn {
  const fn = call.getArguments().at(-1);
  if (
    fn == null ||
    !(Node.isArrowFunction(fn) || Node.isFunctionExpression(fn))
  ) {
    throw new Error(`Expected callback in: ${call.getText().slice(0, 60)}`);
  }

  return fn;
}

const plans: Record<string, MethodPlan> = {};

interface Op {
  name: string;
  args: Node[];
  /** Arguments of the second call for `name(...)(...)`. */
  curried?: Node[];
}

/**
 * Unwinds `t.a(...).b(...)(...)` into its ordered calls. Returns undefined if it is not such a chain.
 */
function unwindChain(expression: Node): Op[] | undefined {
  const ops: Op[] = [];
  let current: Node = expression;
  while (Node.isCallExpression(current)) {
    const callee = current.getExpression();
    if (Node.isPropertyAccessExpression(callee)) {
      ops.unshift({ name: callee.getName(), args: current.getArguments() });
      current = callee.getExpression();
    } else if (
      Node.isCallExpression(callee) &&
      Node.isPropertyAccessExpression(callee.getExpression())
    ) {
      const access = callee.getExpression() as PropertyAccessExpression;
      ops.unshift({
        name: access.getName(),
        args: callee.getArguments(),
        curried: current.getArguments(),
      });
      current = access.getExpression();
    } else {
      return undefined;
    }
  }

  return Node.isIdentifier(current) ? ops : undefined;
}

function statementsOf(fn: Fn): Node[] | undefined {
  const body = fn.getBody();
  if (Node.isBlock(body)) {
    return body.getStatements();
  }

  return body == null ? undefined : [body];
}

function expressionOf(statement: Node): Node {
  return Node.isExpressionStatement(statement)
    ? statement.getExpression()
    : statement;
}

/**
 * Converts the variant calls of one `t.describe` callback to `.capture(...)` text.
 */
function variantsOf(fn: Fn): string[] | undefined {
  const captures: string[] = [];
  for (const statement of statementsOf(fn) ?? []) {
    const ops = unwindChain(expressionOf(statement));
    if (ops == null) {
      return undefined;
    }

    for (const op of ops) {
      const args = op.args.map((a) => a.getText()).join(', ');
      if (op.name === 'it' && op.curried == null) {
        captures.push(`.capture(${args})`);
      } else if (op.name === 'itRepeated' && op.curried == null) {
        captures.push(`.captureRepeated(${args})`);
      } else {
        return undefined;
      }
    }
  }

  return captures;
}

// 3. Collect snapshot variants from seededTests
const handledStatements: Node[] = [];
const seededCall = findDescendantCalls(
  moduleBody,
  (call) => call.getExpression().getText() === 'seededTests'
)[0];
if (seededCall != null) {
  const factory = seededCall.getArguments()[2];
  if (
    factory != null &&
    (Node.isArrowFunction(factory) || Node.isFunctionExpression(factory))
  ) {
    for (const statement of statementsOf(factory) ?? []) {
      const ops = unwindChain(expressionOf(statement));
      const converted = ops == null ? undefined : convertSeededStatement(ops);
      if (converted == null) {
        warn(
          `Left unconverted seededTests statement: ${statement.getText().slice(0, 60)}...`
        );
        continue;
      }

      for (const [method, captures] of converted) {
        (plans[method] ??= { captures: [], bodies: [] }).captures.push(
          ...captures
        );
      }

      handledStatements.push(statement);
    }
  }
}

function convertSeededStatement(
  ops: Op[]
): Array<[string, string[]]> | undefined {
  const result: Array<[string, string[]]> = [];
  for (const op of ops) {
    const multi = op.name === 'itEach' || op.name === 'describeEach';
    const names = (multi ? op.args : op.args.slice(0, 1)).map(stringValue);
    if (names.length === 0 || names.some((n) => n == null || !smfs.has(n))) {
      return undefined;
    }

    switch (op.name) {
      case 'it': {
        result.push([names[0]!, [".capture('noArgs')"]]);
        break;
      }
      case 'itRepeated': {
        result.push([
          names[0]!,
          [`.captureRepeated('noArgs', ${op.args[1].getText()})`],
        ]);
        break;
      }
      case 'itEach': {
        for (const name of names) {
          result.push([name!, [".capture('noArgs')"]]);
        }

        break;
      }
      case 'describe': {
        const fn = op.args[1];
        const captures =
          Node.isArrowFunction(fn) || Node.isFunctionExpression(fn)
            ? variantsOf(fn)
            : undefined;
        if (captures == null) {
          return undefined;
        }

        result.push([names[0]!, captures]);
        break;
      }

      case 'describeEach': {
        const fn = op.curried?.[0];
        const captures =
          fn != null &&
          (Node.isArrowFunction(fn) || Node.isFunctionExpression(fn))
            ? variantsOf(fn)
            : undefined;
        if (captures == null) {
          return undefined;
        }

        for (const name of names) {
          result.push([name!, captures]);
        }

        break;
      }

      default: {
        return undefined;
      }
    }
  }

  return result;
}

function findDescendantCalls(
  node: Node,
  predicate: (call: CallExpression) => boolean
): CallExpression[] {
  return node.getDescendantsOfKind(SyntaxKind.CallExpression).filter(predicate);
}

// 4. Collect custom describe blocks of SMFs
const movedStatements: Node[] = [];
function visit(node: Node): void {
  for (const child of node.getChildren()) {
    if (child === seededCall?.getParent()) {
      continue;
    }

    if (
      Node.isCallExpression(child) &&
      child.getExpression().getText() === 'describe'
    ) {
      const title = stringValue(child.getArguments()[0]);
      const method = title?.replace(/\(\)$/, '');
      if (method != null && smfs.has(method)) {
        const fn = child.getArguments()[1];
        if (Node.isArrowFunction(fn) || Node.isFunctionExpression(fn)) {
          (plans[method] ??= { captures: [], bodies: [] }).bodies.push(
            (statementsOf(fn) ?? [])
              .map((s) => s.getFullText().trim())
              .join('\n\n')
          );
          movedStatements.push(
            child.getFirstAncestorByKindOrThrow(SyntaxKind.ExpressionStatement)
          );
          continue;
        }
      }
    }

    visit(child);
  }
}
visit(moduleBody);

// 5. Generate the new files
const imports = spec.getImportDeclarations();
const helpers = spec
  .getStatements()
  .filter((s) => s !== moduleDescribe && !Node.isImportDeclaration(s))
  .map((s) => s.getFullText().trim());

function relativeSpecifier(specifier: string, fromDir: string): string {
  if (!specifier.startsWith('.')) {
    return specifier;
  }

  const rel = posix.normalize(
    relative(fromDir, resolve(dirname(specPath), specifier)).replaceAll(
      '\\',
      '/'
    )
  );
  return rel.startsWith('.') ? rel : `./${rel}`;
}

mkdirSync(targetDir, { recursive: true });

for (const [method, plan] of Object.entries(plans)) {
  const smf = smfs.get(method)!;
  if (plan.captures.length === 0 && plan.bodies.length === 0) {
    continue;
  }

  const importLines = imports.map((decl) => {
    const clone = decl.getText();
    const specifier = decl.getModuleSpecifierValue();
    return clone.replace(
      /(['"])[^'"]+\1\s*;?\s*$/,
      `'${relativeSpecifier(specifier, targetDir)}';`
    );
  });
  importLines.push(
    `import { testsFor } from '${relativeSpecifier('../support/tests-for', targetDir)}';`
  );

  const properties: string[] = [];
  if (plan.captures.length > 0) {
    properties.push(
      `snapshots: (registry) => {\n registry\n${plan.captures.join('\n')};\n }`
    );
  }

  if (plan.bodies.length > 0) {
    properties.push(
      `seeded: (fakerCore) => {\n${plan.bodies.join('\n\n')}\n }`
    );
  }

  const text = `${importLines.join('\n')}\n\n${helpers.join('\n\n')}\n\ntestsFor(${smf.fnName}, {\n${properties.join(',\n')},\n});\n`;
  const outPath = resolve(targetDir, `${smf.fileName}.spec.ts`);
  const out = project.createSourceFile(outPath, text, { overwrite: true });

  // faker.<module>.<method>(...) => fake<Module><Method>(fakerCore, ...)
  const used = new Set<Smf>([smf]);
  const calls = out
    .getDescendantsOfKind(SyntaxKind.CallExpression)
    .filter((call) => {
      const callee = call.getExpression();
      return (
        Node.isPropertyAccessExpression(callee) &&
        smfs.has(callee.getName()) &&
        callee.getExpression().getText() === `faker.${moduleName}`
      );
    })
    .toSorted((a, b) => b.getStart() - a.getStart());
  for (const call of calls) {
    const target = smfs.get(
      (call.getExpression() as PropertyAccessExpression).getName()
    )!;
    used.add(target);
    const args = call.getArguments().map((a) => a.getText());
    call.replaceWithText(
      `${target.fnName}(${['fakerCore', ...args].join(', ')})`
    );
  }

  // faker.definitions => fakerCore.locale
  const definitionAccesses = out
    .getDescendantsOfKind(SyntaxKind.PropertyAccessExpression)
    .filter((access) => access.getText() === 'faker.definitions')
    .toSorted((a, b) => b.getStart() - a.getStart());
  for (const access of definitionAccesses) {
    access.replaceWithText('fakerCore.locale');
  }

  // Locale data has to be provided explicitly to the FakerCore
  if (out.getFullText().includes('fakerCore.locale')) {
    const testsForCall = out
      .getDescendantsOfKind(SyntaxKind.CallExpression)
      .find((call) => call.getExpression().getText() === 'testsFor')!;
    const optionsArg = testsForCall
      .getArguments()[1]
      .asKindOrThrow(SyntaxKind.ObjectLiteralExpression);
    optionsArg.insertPropertyAssignment(0, {
      name: 'fakerOptions',
      initializer: '{ locale: en }',
    });
    out.addImportDeclaration({
      defaultImport: 'en',
      moduleSpecifier: relativeSpecifier('../../src/locales/en', targetDir),
    });
  }

  for (const s of used) {
    out.addImportDeclaration({
      namedImports: [s.fnName],
      moduleSpecifier: relativeSpecifier(
        relative(dirname(specPath), s.sourcePath).replaceAll('\\', '/'),
        targetDir
      ),
    });
  }

  // Drop unused imports and helpers (may need multiple passes)
  for (let i = 0; i < 5; i++) {
    const before = out.getFullText();
    out.fixUnusedIdentifiers();
    if (out.getFullText() === before) {
      break;
    }
  }

  if (
    /\b(faker|customFaker)\b/.test(
      out.getFullText().replaceAll('fakerCore', '')
    )
  ) {
    warn(
      `${outPath} still references 'faker' or 'customFaker' directly; please adjust manually.`
    );
  }

  out.saveSync();
  console.log(`Wrote ${relative(root, outPath)}`);
}

// 6. Remove the converted parts from the original file and move the remainder
function removeAndPrune(statement: Node): void {
  const block = statement.getParentIfKind(SyntaxKind.Block);
  const owner = block?.getFirstAncestorByKind(SyntaxKind.ExpressionStatement);
  (statement as Statement).remove();
  if (
    block != null &&
    !block.wasForgotten() &&
    block.getStatements().length === 0 &&
    owner != null &&
    owner !== moduleDescribe
  ) {
    removeAndPrune(owner);
  }
}

const writtenMethods = new Set(
  Object.entries(plans)
    .filter(([, p]) => p.captures.length + p.bodies.length > 0)
    .map(([m]) => m)
);
if (writtenMethods.size > 0) {
  const seededStatement = seededCall?.getFirstAncestorByKind(
    SyntaxKind.ExpressionStatement
  );
  for (const node of [...handledStatements, ...movedStatements]) {
    if (!node.wasForgotten()) {
      removeAndPrune(node);
    }
  }

  if (seededStatement != null && !seededStatement.wasForgotten()) {
    // expression-bodied factories are not pruned by the block logic
    // aka (t) => t.it (expression-bodied) vs (t) => { t.it(...) } (block-bodied)
    const factory = seededCall.getArguments()[2];
    if (Node.isArrowFunction(factory) && !Node.isBlock(factory.getBody())) {
      seededStatement.remove();
    }
  }

  const describeStillThere = !moduleDescribe.wasForgotten();
  if (describeStillThere && (statementsOf(moduleBody) ?? []).length === 0) {
    moduleDescribe.remove();
  }

  for (let i = 0; i < 5; i++) {
    const before = spec.getFullText();
    spec.fixUnusedIdentifiers();
    if (spec.getFullText() === before) {
      break;
    }
  }

  for (const decl of spec.getImportDeclarations()) {
    decl.setModuleSpecifier(
      relativeSpecifier(decl.getModuleSpecifierValue(), targetDir)
    );
  }

  spec.saveSync();
  const moduleSpecPath = resolve(targetDir, 'module.spec.ts');
  renameSync(specPath, moduleSpecPath);

  const snapshotPath = resolve(
    root,
    'test/modules/__snapshots__',
    `${moduleName}.spec.ts.snap`
  );
  rmSync(snapshotPath, { force: true });

  console.log(
    `Moved ${relative(root, specPath)} to ${relative(root, moduleSpecPath)}`
  );
}
