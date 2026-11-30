import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonFullName } from '../../../src/modules/person/full-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonFullName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with firstName', { firstName: 'John' })
      .capture('with lastName', { lastName: 'Doe' })
      .capture('with sex', { sex: 'female' })
      .capture('with all (sex)', {
        firstName: 'John',
        lastName: 'Doe',
        sex: 'female',
      });
  },
  seeded: (fakerCore) => {
    it('should return a name with firstName and lastName', () => {
      const name = fakePersonFullName(fakerCore);

      expect(name).toBeTypeOf('string');
      expect(name).toContain(' ');
    });

    it('should return a sex-specific full name', () => {
      const { prefix, first_name, last_name, suffix } = fakerCore.locale.person;

      const generic = [
        ...(prefix?.generic ?? []),
        ...(first_name?.generic ?? []),
        ...(last_name?.generic ?? []),
        ...(suffix ?? []),
      ];
      const female = [
        ...(prefix?.female ?? []),
        ...(first_name?.female ?? []),
        ...(last_name?.female ?? []),
      ];
      const male = [
        ...(prefix?.male ?? []),
        ...(first_name?.male ?? []),
        ...(last_name?.male ?? []),
      ];

      const name = fakePersonFullName(fakerCore);
      for (const part of name.split(/[ -]/)) {
        expect([...generic, ...female, ...male]).toContain(part);
      }

      const genericName = fakePersonFullName(fakerCore, { sex: 'generic' });
      for (const part of genericName.split(/[ -]/)) {
        expect(generic).toContain(part);
      }

      const femaleName = fakePersonFullName(fakerCore, { sex: 'female' });
      for (const part of femaleName.split(/[ -]/)) {
        expect([...generic, ...female]).toContain(part);
      }

      const maleName = fakePersonFullName(fakerCore, { sex: 'male' });
      for (const part of maleName.split(/[ -]/)) {
        expect([...generic, ...male]).toContain(part);
      }
    });

    it('should return a sex-specific full name with given firstName and lastName', () => {
      const { prefix, suffix } = fakerCore.locale.person;

      const generic = [
        ...(prefix?.generic ?? []),
        'firstName',
        'lastName',
        ...(suffix ?? []),
      ];
      const { female = [], male = [] } = prefix ?? {};

      const name = fakePersonFullName(fakerCore, {
        firstName: 'firstName',
        lastName: 'lastName',
      });
      for (const part of name.split(/[ -]/)) {
        expect([...generic, ...female, ...male]).toContain(part);
      }

      const genericName = fakePersonFullName(fakerCore, {
        sex: 'generic',
        firstName: 'firstName',
        lastName: 'lastName',
      });
      for (const part of genericName.split(/[ -]/)) {
        expect(generic).toContain(part);
      }

      const femaleName = fakePersonFullName(fakerCore, {
        sex: 'female',
        firstName: 'firstName',
        lastName: 'lastName',
      });
      for (const part of femaleName.split(/[ -]/)) {
        expect([...generic, ...female]).toContain(part);
      }

      const maleName = fakePersonFullName(fakerCore, {
        sex: 'male',
        firstName: 'firstName',
        lastName: 'lastName',
      });
      for (const part of maleName.split(/[ -]/)) {
        expect([...generic, ...male]).toContain(part);
      }
    });
  },
});
