import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { en, en_GB, it as itLocale, pt_BR, zh_CN } from '../../../src/locales';
import { fakePhoneNumber } from '../../../src/modules/phone/number';
import { testsFor } from '../../support/tests-for';

testsFor(fakePhoneNumber, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with human style', { style: 'human' })
      .capture('with national style', { style: 'national' })
      .capture('with international style', { style: 'international' })
      .capture('with mobile style', { style: 'mobile' });
  },
  seeded: (fakerCore) => {
    it('should return a random phoneNumber with a random format', () => {
      const actual = fakePhoneNumber(fakerCore);

      expect(actual).toMatch(/\d/);
    });
  },
  manual: () => {
    it('should return a fixed length mobile format in en_GB locale', () => {
      const fakerCore = createFakerCore({ locale: en_GB });
      const actualMobile = fakePhoneNumber(fakerCore, { style: 'mobile' });

      expect(actualMobile).toMatch(/0\d{10}/);
    });

    it('should return a valid area code and prefix in pt_BR locale', () => {
      const areaCode =
        '(1[1-9]|2[12478]|3[1-578]|4[1-9]|5[1345]|6[1-9]|7[134579]|8[1-9]|9[1-9])';
      const fakerCore = createFakerCore({ locale: pt_BR });

      const actualNational = fakePhoneNumber(fakerCore, { style: 'national' });

      expect(actualNational).toMatch(
        new RegExp(`^\\(${areaCode}\\) (9\\d{4}|[2-5]\\d{3})-\\d{4}$`)
      );

      const actualMobile = fakePhoneNumber(fakerCore, { style: 'mobile' });

      expect(actualMobile).toMatch(new RegExp(`^${areaCode}9\\d{8}$`));
    });

    it('should return a valid area code or mobile prefix in zh_CN locale', () => {
      const areaCode =
        '(10|2[0-57-9]|311|371|4[135]1|5(12|3[12]|51|7[14]|91)|7(31|5[57]|69|91)|871|898)';
      const mobilePrefix =
        '1(3\\d|4[57]|5[0-35-9]|6[2567]|7[0-35-8]|8\\d|9[0-35-9])';

      const fakerCore = createFakerCore({ locale: zh_CN });

      const actualNational = fakePhoneNumber(fakerCore, { style: 'national' });

      expect(actualNational).toMatch(
        new RegExp(
          `^(0${areaCode} [2-9]{2}\\d{2}|${mobilePrefix} \\d{4}) \\d{4}$`
        )
      );

      const actualInternational = fakePhoneNumber(fakerCore, {
        style: 'international',
      });

      expect(actualInternational).toMatch(
        new RegExp(`^\\+86(${areaCode}[2-9]{2}\\d{6}|${mobilePrefix}\\d{8})$`)
      );

      const actualMobile = fakePhoneNumber(fakerCore, { style: 'mobile' });

      expect(actualMobile).toMatch(new RegExp(`^${mobilePrefix}\\d{8}$`));
    });

    it('should return a valid area code or mobile prefix in it locale', () => {
      const landline =
        '(0[26][2-9]\\d{7}|0(1[01]|4[159]|5[15]|7[015]|8[015]|9[015])[2-9]\\d{6})';
      const mobile = '3[2-9]\\d{8}';
      const fakerCore = createFakerCore({ locale: itLocale });

      const actualHuman = fakePhoneNumber(fakerCore, { style: 'human' });

      expect(actualHuman.replaceAll(' ', '')).toMatch(
        new RegExp(`^(\\+39)?(${landline}|${mobile})$`)
      );

      const actualNational = fakePhoneNumber(fakerCore, { style: 'national' });

      expect(actualNational.replaceAll(' ', '')).toMatch(
        new RegExp(`^(${landline}|${mobile})$`)
      );

      const actualInternational = fakePhoneNumber(fakerCore, {
        style: 'international',
      });

      expect(actualInternational).toMatch(
        new RegExp(`^\\+39(${landline}|${mobile})$`)
      );

      const actualMobile = fakePhoneNumber(fakerCore, { style: 'mobile' });

      expect(actualMobile).toMatch(new RegExp(`^${mobile}$`));
    });
  },
});
