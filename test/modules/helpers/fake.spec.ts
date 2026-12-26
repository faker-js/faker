import { expect, it } from 'vitest';
import type { FakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { Faker } from '../../../src/faker';
import { faker } from '../../../src/locale/en';
import en from '../../../src/locales/en';
import { testsFor } from '../../support/tests-for';

const fakeHelpersFake = (fakerCore: FakerCore, pattern: string | string[]) =>
  new Faker(fakerCore).helpers.fake(pattern);

testsFor(fakeHelpersFake, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('with empty string', '')
      .capture('with a static template', 'my test string')
      .capture('with a dynamic template', 'my string: {{string.sample}}')
      .capture('with multiple static templates', ['A', 'B', 'C'])
      .capture('with multiple dynamic templates', [
        '{{string.sample}}',
        '{{location.city_name}}',
        '{{location.streetAddress}}',
      ]);
  },
  manual: () => {
    it('does allow empty string input', () => {
      const actual = faker.helpers.fake('');
      expect(actual).toBe('');
    });

    it('replaces a token with a random value for a method without parentheses', () => {
      const actual = faker.helpers.fake('{{string.numeric}}');
      expect(actual).toMatch(/^\d$/);
    });

    it('replaces multiple tokens with random values for methods without parentheses', () => {
      const actual = faker.helpers.fake(
        '{{string.numeric}}{{string.numeric}}{{string.numeric}}'
      );
      expect(actual).toMatch(/^\d{3}$/);
    });

    it('replaces a token with a random value for a method with empty parentheses', () => {
      const actual = faker.helpers.fake('{{string.numeric()}}');
      expect(actual).toMatch(/^\d$/);
    });

    it('replaces a token with a random value for a method with an unquoted parameter', () => {
      const random = faker.helpers.fake('{{helpers.slugify(This Works)}}');
      expect(random).toBe('This-Works');
    });

    it('replaces a token with a random value for a method with a simple parameter', () => {
      const actual = faker.helpers.fake('{{string.numeric(3)}}');
      expect(actual).toMatch(/^\d{3}$/);
    });

    it('replaces a token with a random value for a method with an array parameter', () => {
      const arr = ['one', 'two', 'three'];
      const actual = faker.helpers.fake(
        '{{helpers.arrayElement(["one", "two", "three"])}}'
      );
      expect(arr).toContain(actual);
    });

    it('replaces a token with a random value for a method with an object parameter', () => {
      const actual = faker.helpers.fake('{{string.alpha({"length": 3})}}');
      expect(actual).toMatch(/^[a-z]{3}$/i);
    });

    it('replaces a token with a random value for a method with a nested object parameter', () => {
      const actual = faker.helpers.fake(
        '{{string.alpha({"length":{"min":2,"max":4}})}} {{string.alpha({"exclude":[")"],"length":{"min":2,"max":4}})}}'
      );
      expect(actual).toMatch(/^[a-z]{2,4} [a-z]{2,4}$/i);
    });

    it('replaces a token with a random value for a method with multiple parameters', () => {
      const actual = faker.helpers.fake(
        '{{string.numeric(5, {"allowLeadingZeros": true})}}'
      );
      expect(actual).toMatch(/^\d{5}$/);
    });

    it('replaces nested tokens inside a JSON string array parameter', () => {
      const actual = faker.helpers.fake(
        '{{helpers.arrayElement(["{{person.firstName}}", "{{person.lastName}}"])}}'
      );
      expect(actual).toBeTruthy();
      expect(actual).not.toMatch(/[{}()[\]"]/);
    });

    it('replaces a nested token inside a JSON string parameter', () => {
      const actual = faker.helpers.fake(
        '{{helpers.fake("{{person.firstName}}")}}'
      );
      expect(actual).toBeTruthy();
      expect(actual).not.toMatch(/[{}()[\]"]/);
    });

    it('ignores closing parentheses and braces inside a JSON string parameter', () => {
      const actual = faker.helpers.fake('{{helpers.arrayElement(["a)}}b"])}}');
      expect(actual).toBe('a)}}b');
    });

    it('should throw if the closing parenthesis is missing before another token', () => {
      expect(() =>
        faker.helpers.fake('{{string.alpha(5}} {{string.alpha(5)}}')
      ).toThrow(new FakerError(`Missing closing parenthesis in '(5'`));
    });

    it('should throw with empty array parameters', () => {
      expect(() => faker.helpers.fake([])).toThrow(
        new FakerError('Cannot get value from empty dataset.')
      );
    });

    it('does not allow invalid module name', () => {
      expect(() => faker.helpers.fake('{{foo.bar}}')).toThrow(
        new FakerError(`Cannot resolve expression 'foo.bar'`)
      );
    });

    it('does allow missing method name', () => {
      const actual = faker.helpers.fake('{{location}}');
      expect(actual).toBe('[object Object]');
    });

    it('does not allow invalid method name', () => {
      expect(() => faker.helpers.fake('{{location.foo}}')).toThrow(
        new FakerError(`Cannot resolve expression 'location.foo'`)
      );
    });

    it('should support complex data', () => {
      const actual = faker.helpers.fake('{{science.unit}}');
      expect(actual).toBe('[object Object]');
    });

    it('should support resolving a value in a complex object', () => {
      const complex = faker.helpers.fake('{{airline.airline}}');
      expect(complex).toBe('[object Object]');

      const actual = faker.helpers.fake('{{airline.airline.iataCode}}');
      expect(actual).toBeTypeOf('string');
      expect(
        faker.definitions.airline.airline.map(({ iataCode }) => iataCode)
      ).toContain(actual);
    });

    it('should be able to return empty strings', () => {
      expect(faker.helpers.fake('{{string.alphanumeric(0)}}')).toBe('');
    });

    it('should be able to return locale definition strings', () => {
      expect(faker.definitions.phone_number?.format.human).toContain(
        faker.helpers.fake('{{phone_number.format.human}}')
      );
    });

    it('should be able to return locale definition strings that starts with the name of an existing module', () => {
      expect(faker.definitions.location.city_name).toContain(
        faker.helpers.fake('{{location.city_name}}')
      );
    });

    it('should be able to pass multiple static templates', () => {
      expect(['A', 'B', 'C']).toContain(faker.helpers.fake(['A', 'B', 'C']));
    });

    it('should be able to pass multiple dynamic templates', () => {
      expect(faker.definitions.company.buzz_noun).toContain(
        faker.helpers.fake(['{{company.buzz_noun}}', '{{company.buzzNoun}}'])
      );
    });

    it('should be able to handle only {{ brackets', () => {
      expect(faker.helpers.fake('{{hello')).toBe('{{hello');
      expect(faker.helpers.fake('hello{{')).toBe('hello{{');
    });

    it('should be able to handle only }} brackets', () => {
      expect(faker.helpers.fake('hello}}')).toBe('hello}}');
      expect(faker.helpers.fake('}}hello')).toBe('}}hello');
    });

    it('should be able to handle inverted brackets', () => {
      expect(faker.helpers.fake('}}hello{{')).toBe('}}hello{{');
    });

    it('should be able to handle random }} brackets', () => {
      expect(faker.helpers.fake('}}hello{{string.alpha}}')).toMatch(
        /^}}hello[a-zA-Z]$/
      );
    });

    it('should be able to handle connected brackets', () => {
      expect(faker.helpers.fake('{{{string.alpha}}}')).toMatch(/^{[a-zA-Z]}$/);
    });

    it('should be able to handle empty brackets', () => {
      expect(faker.helpers.fake('{{}}')).toBe('{{}}');
    });

    it('should be able to handle special replacement patterns', () => {
      // oxlint-disable-next-line typescript/no-explicit-any
      (faker.string as any).special = () => '$&';

      expect(faker.helpers.fake('{{string.special}}')).toBe('$&');

      // oxlint-disable-next-line typescript/no-explicit-any
      delete (faker.string as any).special;
    });

    it('should not trim whitespace', () => {
      expect(faker.helpers.fake('   ---   ')).toBe('   ---   ');
    });
  },
});
