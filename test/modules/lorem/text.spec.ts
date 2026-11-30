import { expect, it } from 'vitest';
import { fakeLoremText } from '../../../src/modules/lorem/text';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLoremText, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return text', () => {
      const actual = fakeLoremText(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
    });
  },
});
