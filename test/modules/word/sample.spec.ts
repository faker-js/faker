import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeWordSample } from '../../../src/modules/word/sample';
import { testsFor } from '../../support/tests-for';

testsFor(fakeWordSample, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length = 4', 4)
      .capture('with options.length', { length: 4 })
      .capture('with options.strategy', { strategy: 'shortest' })
      .capture('with options.length and options.strategy', {
        length: { min: 18, max: 20 },
        strategy: 'closest',
      });
  },
  seeded: (fakerCore) => {
    it('returns a word sample', () => {
      const actual = fakeWordSample(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
