import en from '../../../src/locales/en';
import { fakeLocationCity } from '../../../src/modules/location/city';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationCity, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
});
