import { expect, it } from 'vitest';

type ModuleClass = abstract new (...args: never[]) => object;

/**
 * Creates a snapshot of the public API of the given modules.
 *
 * @param modules The modules to snapshot.
 */
export function snapshotModuleApi(modules: Record<string, ModuleClass>): void {
  it.each(Object.entries(modules))('%s public api', (_, Module) => {
    const api = new Set<string>();
    let prototype = Module.prototype;

    while (prototype != null && prototype !== Object.prototype) {
      for (const name of Object.getOwnPropertyNames(prototype)) {
        if (name !== 'constructor') {
          api.add(name);
        }
      }

      prototype = Object.getPrototypeOf(prototype);
    }

    expect([...api].toSorted()).toMatchSnapshot();
  });
}
