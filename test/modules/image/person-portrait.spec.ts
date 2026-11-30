import { expect, it } from 'vitest';
import { Sex } from '../../../src';
import { fakeImagePersonPortrait } from '../../../src/modules/image/person-portrait';
import { testsFor } from '../../support/tests-for';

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
      const imageUrl = fakeImagePersonPortrait(fakerCore);

      expect(imageUrl).toBeTypeOf('string');
      expect(imageUrl).toMatch(
        /^https:\/\/cdn\.jsdelivr\.net\/gh\/faker-js\/assets-person-portrait\/(female|male)\/512\/\d{1,2}\.jpg$/
      );
      expect(() => new URL(imageUrl)).not.toThrow();
    });

    it.each(Object.values(Sex))(
      'should return a random avatar url from AI for %s',
      (sex) => {
        const imageUrl = fakeImagePersonPortrait(fakerCore, { sex });

        expect(imageUrl).toBeTypeOf('string');
        expect(imageUrl).toMatch(
          /^https:\/\/cdn\.jsdelivr\.net\/gh\/faker-js\/assets-person-portrait\/(female|male)\/512\/\d{1,2}\.jpg$/
        );
        expect(() => new URL(imageUrl)).not.toThrow();
      }
    );

    it('should return a random avatar url from AI with fixed size and sex', () => {
      const imageUrl = fakeImagePersonPortrait(fakerCore, {
        sex: 'male',
        size: 128,
      });

      expect(imageUrl).toBeTypeOf('string');
      expect(imageUrl).toMatch(
        /^https:\/\/cdn\.jsdelivr\.net\/gh\/faker-js\/assets-person-portrait\/male\/128\/\d{1,2}\.jpg$/
      );
      expect(() => new URL(imageUrl)).not.toThrow();
    });
  },
});
