import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationState } from '../../../src/modules/location/state';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationState, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with options', { abbreviated: true });
  },
  seeded: (fakerCore) => {
    it('returns a random state', () => {
      const actual = fakeLocationState(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.location.state).toContain(actual);
    });

    it('returns a random long state', () => {
      const actual = fakeLocationState(fakerCore, { abbreviated: false });

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.location.state).toContain(actual);
    });

    it('returns a random abbreviated state', () => {
      const actual = fakeLocationState(fakerCore, { abbreviated: true });

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.location.state_abbr).toContain(actual);
    });
  },
});
