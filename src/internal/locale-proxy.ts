import type { LocaleDefinition } from '../definitions';
import { FakerError } from '../errors/faker-error';

const LOCALE_PROXY_TAG = Symbol('FakerLocaleProxy');

/**
 * A proxy for LocaleDefinition that marks all properties as required and throws an error when an entry is accessed that is not defined.
 */
export type LocaleProxy = Readonly<
  {
    [key in keyof LocaleDefinition]-?: LocaleProxyCategory<
      LocaleDefinition[key]
    >;
  } & {
    /**
     * The raw locale definition used to create this proxy.
     * This can be useful to check if a category/entry exists without triggering the proxy's error.
     */
    raw: LocaleDefinition;
    /**
     * Marker to identify a `LocaleProxy`.
     */
    [LOCALE_PROXY_TAG]: true;
  }
>;

type LocaleProxyCategory<T> = Readonly<{
  [key in keyof T]-?: LocaleProxyEntry<T[key]>;
}>;

type LocaleProxyEntry<T> = unknown extends T ? T : Readonly<NonNullable<T>>;

type ToJSON = (key?: string) => unknown;

const throwReadOnlyError: () => never = () => {
  throw new FakerError('You cannot edit the locale data on the faker instance');
};

/**
 * Checks if the given value is a LocaleProxy.
 *
 * @param value The value to check.
 *
 * @returns True if the value is a LocaleProxy, false otherwise.
 */
function isLocaleProxy(value: unknown): value is LocaleProxy {
  return (
    value != null &&
    typeof value === 'object' &&
    (value as LocaleProxy)[LOCALE_PROXY_TAG] === true
  );
}

/**
 * Creates a proxy for LocaleDefinition that throws an error if an undefined property is accessed.
 *
 * @param locale The locale definition to create the proxy for.
 */
export function createLocaleProxy(
  locale: LocaleDefinition | LocaleProxy
): LocaleProxy {
  if (isLocaleProxy(locale)) {
    return locale;
  }

  const proxies = {
    raw: locale,
    toJSON: toJSON(locale) as unknown,
  } as LocaleDefinition;

  return new Proxy(locale, {
    has(): true {
      // Categories are always present (proxied), that's why we return true.
      return true;
    },

    get(
      target: LocaleDefinition,
      categoryName: keyof LocaleProxy
    ): LocaleProxy[keyof LocaleProxy] {
      if (typeof categoryName === 'symbol') {
        if (categoryName === LOCALE_PROXY_TAG) {
          return true;
        }

        return target[categoryName];
      }

      if (categoryName === 'nodeType') {
        return target[categoryName];
      }

      return (proxies[categoryName] ??= createCategoryProxy(
        categoryName,
        target[categoryName]
      ));
    },

    set: throwReadOnlyError,
    deleteProperty: throwReadOnlyError,
  }) as unknown as LocaleProxy;
}

/**
 * Checks that the value is not null or undefined and throws an error if it is.
 *
 * @param value The value to check.
 * @param path The path to the locale data.
 *
 * @throws {FakerError} If the locale data are missing or not applicable to this locale.
 */
export function assertLocaleData<T>(
  value: T,
  ...path: string[]
): asserts value is NonNullable<T> {
  if (value === null) {
    throw new FakerError(
      `The locale data for '${path.join('.')}' aren't applicable to this locale.
  If you think this is a bug, please report it at: https://github.com/faker-js/faker`
    );
  } else if (value === undefined) {
    throw new FakerError(
      `The locale data for '${path.join('.')}' are missing in this locale.
  If this is a custom Faker instance, please make sure all required locales are used e.g. '[de_AT, de, en, base]'.
  Please contribute the missing data to the project or use a locale/Faker instance that has these data.
  For more information see https://fakerjs.dev/guide/localization.html`
    );
  }
}

/**
 * Creates a proxy for a category that throws an error when accessing an undefined property.
 *
 * @param categoryName The name of the category.
 * @param categoryData The module to create the proxy for.
 */
function createCategoryProxy<
  TCategoryData extends Record<string | symbol, unknown>,
>(
  categoryName: string,
  categoryData: TCategoryData = {} as TCategoryData
): Required<TCategoryData> {
  return new Proxy(categoryData, {
    has(target: TCategoryData, entryName: keyof TCategoryData): boolean {
      const value = target[entryName];
      return value != null;
    },

    get(
      target: TCategoryData,
      entryName: keyof TCategoryData
    ): TCategoryData[keyof TCategoryData] | ToJSON {
      const value = target[entryName];
      if (typeof entryName === 'symbol' || entryName === 'nodeType') {
        return value;
      }

      if (entryName === 'toJSON') {
        return toJSON(target);
      }

      assertLocaleData(value, categoryName, entryName.toString());
      return value;
    },

    set: throwReadOnlyError,
    deleteProperty: throwReadOnlyError,
  }) as Required<TCategoryData>;
}

/**
 * Returns a function that serializes the target object to JSON.
 *
 * @param target The object to serialize.
 *
 * @returns A function that returns the JSON representation of the target.
 */
function toJSON(target: Record<string, unknown>): ToJSON {
  const { toJSON } = target;

  return typeof toJSON === 'function'
    ? (toJSON as ToJSON).bind(target)
    : () => target;
}
