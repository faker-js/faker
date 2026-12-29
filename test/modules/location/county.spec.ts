import en from '../../../src/locales/en';
import { fakeLocationCounty } from '../../../src/modules/location/county';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationCounty, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
});
