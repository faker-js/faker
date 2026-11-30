import isUUID from 'validator/lib/isUUID';
import { describe, expect, it } from 'vitest';
import { fakeStringUuid } from '../../../src/modules/string/uuid';
import { testsFor } from '../../support/tests-for';

function isUuidV4(value: string) {
  return isUUID(value, '4');
}

function isUuidV7(value: string) {
  return isUUID(value, '7');
}

testsFor(fakeStringUuid, {
  seeded: (fakerCore) => {
    describe('version 4', () => {
      it('generates a valid UUID', () => {
        const uuid = fakeStringUuid(fakerCore, { version: 4 });
        expect(uuid).toSatisfy(isUuidV4);
      });
    });

    describe('version 7', () => {
      it('generates a valid UUID', () => {
        const uuid = fakeStringUuid(fakerCore, { version: 7 });
        expect(uuid).toSatisfy(isUuidV7);
      });

      it('generates nil bytes in the unix part if 0 is given as a ref date', () => {
        const uuid = fakeStringUuid(fakerCore, { version: 7, refDate: 0 });

        expect(uuid).toSatisfy(isUuidV7);
        expect(uuid).toStartWith('00000000-0000');
      });

      it('generates nil bytes in the unix part if a negative is given as a ref date', () => {
        const uuid = fakeStringUuid(fakerCore, { version: 7, refDate: -3000 });

        expect(uuid).toSatisfy(isUuidV7);
        expect(uuid).toStartWith('00000000-0000');
      });

      it('generates max bytes in the unix part if the maximum unix time epoch is given as a ref date', () => {
        const uuid = fakeStringUuid(fakerCore, {
          version: 7,
          refDate: 0xffffffffffff,
        });

        expect(uuid).toSatisfy(isUuidV7);
        expect(uuid).toStartWith('ffffffff-ffff');
      });
    });
  },
});
