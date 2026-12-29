import en from '../../../src/locales/en';
import { fakeLocationCountry } from '../../../src/modules/location/country';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationCountry, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
});
