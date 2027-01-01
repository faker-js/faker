import isUUID from 'validator/lib/isUUID';
import { describe, expect, it, vi } from 'vitest';
import { createFakerCore } from '../../../src/core';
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
  manual: () => {
    it('does not read the default reference date when no options are given', () => {
      const defaultRefDate = vi.fn<() => Date>(() => new Date(0));
      const fakerCore = createFakerCore({ config: { defaultRefDate } });

      fakeStringUuid(fakerCore);

      expect(defaultRefDate).not.toHaveBeenCalled();
    });

    it('does not read the default reference date for version 4', () => {
      const defaultRefDate = vi.fn<() => Date>(() => new Date(0));
      const fakerCore = createFakerCore({ config: { defaultRefDate } });

      fakeStringUuid(fakerCore, { version: 4 });

      expect(defaultRefDate).not.toHaveBeenCalled();
    });

    it('reads the default reference date for version 7 when refDate is omitted', () => {
      const defaultRefDate = vi.fn<() => Date>(() => new Date(0));
      const fakerCore = createFakerCore({ config: { defaultRefDate } });

      const actual = fakeStringUuid(fakerCore, { version: 7 });

      expect(defaultRefDate).toHaveBeenCalledTimes(1);
      expect(actual).toStartWith('00000000-0000-7');
    });

    it('does not read the default reference date for version 7 when refDate is provided', () => {
      const defaultRefDate = vi.fn<() => Date>(() => new Date(0));
      const fakerCore = createFakerCore({ config: { defaultRefDate } });

      const actual = fakeStringUuid(fakerCore, {
        version: 7,
        refDate: '2025-01-22T00:05:32.664Z',
      });

      expect(defaultRefDate).not.toHaveBeenCalled();
      expect(actual).toStartWith('01948b54-1b78-7');
    });
  },
});
