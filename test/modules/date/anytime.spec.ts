import { expect, it } from 'vitest';
import { fakeDateAnytime } from '../../../src/modules/date/anytime';
import { testsFor } from '../../support/tests-for';

const refDate = '2021-02-21T17:09:15.711Z';

testsFor(fakeDateAnytime, {
  snapshots: (registry) => {
    registry
      .capture('with only string refDate', { refDate })
      .capture('with only Date refDate', { refDate: new Date(refDate) })
      .capture('with only number refDate', {
        refDate: new Date(refDate).getTime(),
      });
  },
  seeded: (fakerCore) => {
    it('should return a date', () => {
      const actual = fakeDateAnytime(fakerCore);

      expect(actual).toBeDefined();
      expect(actual).toBeInstanceOf(Date);
    });
  },
});
