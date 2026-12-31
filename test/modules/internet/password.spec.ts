import { isStrongPassword } from 'validator';
import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeInternetPassword } from '../../../src/modules/internet/password';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeInternetPassword, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length option', { length: 10 })
      .capture('with memorable option', {
        memorable: false,
      })
      .capture('with pattern option', {
        pattern: /[0-9]/,
      })
      .capture('with prefix option', {
        prefix: 'test',
      })
      .capture('with length, memorable, pattern and prefix option', {
        length: 10,
        memorable: false,
        pattern: /[0-9]/,
        prefix: 'test',
      });
  },
  seeded: (fakerCore) => {
    it('should return random password', () => {
      const actual = fakeInternetPassword(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(15);
      expect(actual).toMatch(/^\w{15}$/);
    });

    it.each(times(32))(
      'should return random password with length %i',
      (length) => {
        const actual = fakeInternetPassword(fakerCore, { length });

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual).toHaveLength(length);
        expect(actual).toMatch(/^\w+$/);
      }
    );

    it('should return memorable password', () => {
      const actual = fakeInternetPassword(fakerCore, {
        length: 12,
        memorable: true,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(12);
      expect(actual).toMatch(/^\w{12}$/);
    });

    it('should return non memorable password', () => {
      const actual = fakeInternetPassword(fakerCore, {
        length: 12,
        memorable: false,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(12);
      expect(actual).toMatch(/^\w{12}$/);
      // TODO @Shinigami92 2022-02-11: I would say a non memorable password should satisfy `validator.isStrongPassword`, but it does not currently
      //expect(password).toSatisfy(validator.isStrongPassword);
    });

    it('should return non memorable strong password with length 32', () => {
      const actual = fakeInternetPassword(fakerCore, {
        length: 32,
        memorable: false,
        pattern: /(!|\?|&|\[|\]|%|\$|[a-zA-Z0-9])/,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(32);
      // TODO @Shinigami92 2022-02-11: This should definitely be a strong password, but it doesn't :(
      //expect(password).toSatisfy(validator.isStrongPassword);
    });

    it('should return non memorable strong password with length 32 and given prefix', () => {
      const actual = fakeInternetPassword(fakerCore, {
        length: 32,
        memorable: false,
        pattern: /(!|\?|&|\[|\]|%|\$|[a-zA-Z0-9])/,
        prefix: 'a!G6',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(32);
      expect(actual).toStartWith('a!G6');
      expect(actual).toSatisfy(isStrongPassword);
    });

    it('should generate long passwords without overflowing the call stack', () => {
      // Regression test: password generation used to recurse once per character, throwing a RangeError for lengths of ~5000 and above.
      const length = 100_000;

      expect(() => fakeInternetPassword(fakerCore, { length })).not.toThrow();
    });
  },
  manual: () => {
    it.each([
      ['minimum', RANDOMIZER_MIN_VALUE, '!!!'],
      ['maximum', RANDOMIZER_MAX_VALUE, '~~~'],
    ])(
      'should return a printable character for the %s randomizer value',
      (_, randomizer, expected) => {
        const fakerCore = createFakerCore({ randomizer });
        const actual = fakeInternetPassword(fakerCore, {
          length: 3,
          pattern: /./,
        });

        expect(actual).toBe(expected);
      }
    );
  },
});
