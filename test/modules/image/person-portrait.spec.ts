import { it } from 'vitest';
import { fakeImagePersonPortrait } from '../../../src/modules/image/person-portrait';
import { Sex } from '../../../src/modules/person/sex-type';
import { testsFor } from '../../support/tests-for';
import { expectValidUrl } from './_image-test-utils';

testsFor(fakeImagePersonPortrait, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with sex', { sex: 'female' })
      .capture('with size', { size: 128 })
      .capture('with sex and size', { sex: 'male', size: 256 });
  },
  seeded: (fakerCore) => {
    it('should return a random avatar url from AI', () => {
      const actual = fakeImagePersonPortrait(fakerCore);

      expectValidUrl(
        actual,
        /^https:\/\/cdn\.jsdelivr\.net\/gh\/faker-js\/assets-person-portrait\/(female|male)\/512\/\d{1,2}\.jpg$/
      );
    });

    it.each(Object.values(Sex))(
      'should return a random avatar url from AI for %s',
      (sex) => {
        const actual = fakeImagePersonPortrait(fakerCore, { sex });

        expectValidUrl(
          actual,
          /^https:\/\/cdn\.jsdelivr\.net\/gh\/faker-js\/assets-person-portrait\/(female|male)\/512\/\d{1,2}\.jpg$/
        );
      }
    );

    it('should return a random avatar url from AI with fixed size and sex', () => {
      const actual = fakeImagePersonPortrait(fakerCore, {
        sex: 'male',
        size: 128,
      });

      expectValidUrl(
        actual,
        /^https:\/\/cdn\.jsdelivr\.net\/gh\/faker-js\/assets-person-portrait\/male\/128\/\d{1,2}\.jpg$/
      );
    });
  },
});
