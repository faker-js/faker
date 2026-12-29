import { expect, it } from 'vitest';
import { fakeDatatypeBoolean } from '../../../src/modules/datatype/boolean';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatatypeBoolean, {
  snapshots: (registry) => {
    registry
      .captureRepeated('noArgs', 5)
      .capture('with probability', 0.42)
      .capture('with probability option', { probability: 0.13 });
  },
  seeded: (fakerCore) => {
    it('generates a boolean value', () => {
      const actual = fakeDatatypeBoolean(fakerCore);

      expect(actual).toBeTypeOf('boolean');
    });

    it('generates false for probability = 0', () => {
      const actual = fakeDatatypeBoolean(fakerCore, 0);

      expect(actual).toBe(false);
    });

    it('generates true for probability = 1', () => {
      const actual = fakeDatatypeBoolean(fakerCore, 1);

      expect(actual).toBe(true);
    });

    it.each([-5, 0.42, 5])(
      'generates a boolean value with given probability',
      (probability) => {
        const actual = fakeDatatypeBoolean(fakerCore, probability);

        expect(actual).toBeTypeOf('boolean');
      }
    );

    it('generates a boolean value for empty options', () => {
      const actual = fakeDatatypeBoolean(fakerCore, {});

      expect(actual).toBeTypeOf('boolean');
    });

    it('generates false for { probability: 0 }', () => {
      const actual = fakeDatatypeBoolean(fakerCore, { probability: 0 });

      expect(actual).toBe(false);
    });

    it('generates true for { probability: 1 }', () => {
      const actual = fakeDatatypeBoolean(fakerCore, { probability: 1 });

      expect(actual).toBe(true);
    });

    it.each([-5, 0.42, 5])(
      'generates a boolean value with given probability option',
      (probability) => {
        const actual = fakeDatatypeBoolean(fakerCore, { probability });

        expect(actual).toBeTypeOf('boolean');
      }
    );

    it('should not mutate the input object', () => {
      const filledOptions: { probability?: number } = Object.freeze({
        probability: 1,
      });

      expect(() => fakeDatatypeBoolean(fakerCore, filledOptions)).not.toThrow();

      const emptyOptions: { probability?: number } = Object.freeze({});

      expect(() => fakeDatatypeBoolean(fakerCore, emptyOptions)).not.toThrow();
    });
  },
});
