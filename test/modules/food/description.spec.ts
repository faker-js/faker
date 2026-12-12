import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFoodDescription } from '../../../src/modules/food/description';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodDescription, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should be a capitalized string`, () => {
      const actual = fakeFoodDescription(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
