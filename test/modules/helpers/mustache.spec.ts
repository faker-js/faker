import { expect, it } from 'vitest';
import { faker } from '../../../src';
import { fakeHelpersMustache } from '../../../src/modules/helpers/mustache';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersMustache, {
  snapshots: (registry) => {
    registry
      .capture('template with string', 'Hello {{name}}!', { name: 'John' })
      .capture('template with method', 'Hello {{name}}!', {
        name: () => 'John',
      });
  },
  seeded: (fakerCore) => {
    it('returns empty string with no template input', () => {
      expect(fakeHelpersMustache(fakerCore, undefined, {})).toBe('');
    });

    it('returns empty string with empty template input', () => {
      expect(fakeHelpersMustache(fakerCore, '', {})).toBe('');
    });

    it('supports string replace values', () => {
      const actual = fakeHelpersMustache(fakerCore, '1{{value}}3', {
        value: '2',
      });

      expect(actual).toBe('123');
    });

    it('supports function replace values faker values', () => {
      const actual = fakeHelpersMustache(fakerCore, '1{{value}}3', {
        value: faker.string.alphanumeric({ length: 2 }),
      });

      expect(actual).toHaveLength(4);
    });

    it.each([
      ['$&', 4],
      ["$'", 4],
    ])('supports replace value %s', (value, expectedLength) => {
      const actual = fakeHelpersMustache(fakerCore, '1{{value}}3', {
        value,
      });

      expect(actual).toBe(`1${value}3`);
      expect(actual).toHaveLength(expectedLength);
    });

    it('supports function replace values faker function', () => {
      const actual = fakeHelpersMustache(fakerCore, '1{{value}}3', {
        value: () => faker.string.sample(3),
      });

      expect(actual).toHaveLength(5);
    });

    it('supports function replace values no args', () => {
      const actual = fakeHelpersMustache(fakerCore, '1{{value}}3', {
        value: () => '7',
      });

      expect(actual).toBe('173');
    });

    it('supports function replace values with args', () => {
      const actual = fakeHelpersMustache(fakerCore, '1{{value}}3', {
        value: (key) => String(key.length),
      });

      expect(actual).toBe('193');
    });
  },
});
