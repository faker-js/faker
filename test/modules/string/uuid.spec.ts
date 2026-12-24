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
  snapshots: (registry) => {
    const uuidRefDate = '2025-01-22T00:05:32.664Z';

    registry
      .captureRepeated('noArgs', 5)
      .captureRepeated('with version = 4', 5, { version: 4 })
      .capture('with version = 7 and string refDate', {
        version: 7,
        refDate: uuidRefDate,
      })
      .capture('with version = 7 and Date refDate', {
        version: 7,
        refDate: new Date(uuidRefDate),
      })
      .capture('with version = 7 and number refDate', {
        version: 7,
        refDate: new Date(uuidRefDate).getTime(),
      });
  },
  seeded: (fakerCore) => {
    describe('version 4', () => {
      it('generates a valid UUID', () => {
        const actual = fakeStringUuid(fakerCore, { version: 4 });

        expect(actual).toSatisfy(isUuidV4);
      });
    });

    describe('version 7', () => {
      it('generates a valid UUID', () => {
        const actual = fakeStringUuid(fakerCore, { version: 7 });

        expect(actual).toSatisfy(isUuidV7);
      });

      it('generates nil bytes in the unix part if 0 is given as a ref date', () => {
        const actual = fakeStringUuid(fakerCore, { version: 7, refDate: 0 });

        expect(actual).toSatisfy(isUuidV7);
        expect(actual).toStartWith('00000000-0000');
      });

      it('generates nil bytes in the unix part if a negative is given as a ref date', () => {
        const actual = fakeStringUuid(fakerCore, {
          version: 7,
          refDate: -3000,
        });

        expect(actual).toSatisfy(isUuidV7);
        expect(actual).toStartWith('00000000-0000');
      });

      it('generates max bytes in the unix part if the maximum unix time epoch is given as a ref date', () => {
        const actual = fakeStringUuid(fakerCore, {
          version: 7,
          refDate: 0xffffffffffff,
        });

        expect(actual).toSatisfy(isUuidV7);
        expect(actual).toStartWith('ffffffff-ffff');
      });
    });
  },
});
