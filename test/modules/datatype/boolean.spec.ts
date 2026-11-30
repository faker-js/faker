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
      const bool = fakeDatatypeBoolean(fakerCore);
      expect(bool).toBeTypeOf('boolean');
    });

    it('generates false for probability = 0', () => {
      const bool = fakeDatatypeBoolean(fakerCore, 0);
      expect(bool).toBe(false);
    });

    it('generates true for probability = 1', () => {
      const bool = fakeDatatypeBoolean(fakerCore, 1);
      expect(bool).toBe(true);
    });

    it.each([-5, 0.42, 5])(
      'generates a boolean value with given probability',
      (probability) => {
        const bool = fakeDatatypeBoolean(fakerCore, probability);
        expect(bool).toBeTypeOf('boolean');
      }
    );

    it('generates a boolean value for empty options', () => {
      const bool = fakeDatatypeBoolean(fakerCore, {});
      expect(bool).toBeTypeOf('boolean');
    });

    it('generates false for { probability: 0 }', () => {
      const bool = fakeDatatypeBoolean(fakerCore, { probability: 0 });
      expect(bool).toBe(false);
    });

    it('generates true for { probability: 1 }', () => {
      const bool = fakeDatatypeBoolean(fakerCore, { probability: 1 });
      expect(bool).toBe(true);
    });

    it.each([-5, 0.42, 5])(
      'generates a boolean value with given probability option',
      (probability) => {
        const bool = fakeDatatypeBoolean(fakerCore, { probability });
        expect(bool).toBeTypeOf('boolean');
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
