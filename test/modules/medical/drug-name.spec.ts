import { describe, expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalDrugName } from '../../../src/modules/medical/drug-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalDrugName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the drug name array', () => {
      const actual = fakeMedicalDrugName(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.medical.drug_name).toContain(actual);
    });
  },
  manual: () => {
    describe('drug name screening', () => {
      // Real products the generated list must never name. Kept here so that
      // re-adding one is a test failure rather than a silent regression. Several
      // are invisible to a screen of the US and EU human registries: Revalor and
      // Orbax are FDA veterinary products, Lumemox is a moxifloxacin eye drop
      // marketed in India and Kenya, Sonadex a paracetamol tablet sold there and
      // in Kenya, and Nuvizen a medication-device trademark rather than a
      // medicine.
      const REAL_PRODUCTS = [
        'Cetraben',
        'Fendall',
        'Lumemox',
        'Lutein',
        'Nolvadex',
        'Nuvizen',
        'Orbax',
        'Revalor',
        'Sonadex',
        'Velamox',
        'Zoladex',
        'Zolvix',
        'Zovia',
      ];

      // Invented names removed because they read as one of the products above,
      // being a letter or two away from it. Listing only the real product would
      // let the shadowing spelling back in, so both are checked.
      const SHADOWING_NAMES = [
        'Cetrasen', // Cetraben
        'Fendaol', // Fendall
        'Lumein', // Lutein
        'Orbaex', // Orbax
        'Orbamox', // Orbax, and reads as an amoxicillin product besides
        'Solvadex', // Nolvadex
        'Sonaex', // Sonadex
        'Uvelmox', // Velamox
        'Zolnodex', // Zoladex
        'Zolvia', // Zolvix, Zovia
      ];

      // A generated name that ends in one of these reads as a real generic drug
      // rather than an invented brand. Taken from the WHO stem book; note the
      // antacid stem is listed as `-ox/-alox`, but no INN is assigned on the bare
      // `-ox` — 20 of the 38 INNs ending in those letters carry an unrelated stem
      // (deferasirox, nifurtimox, acipimox) — so `alox` is the part that
      // discriminates, and matching bare `ox` would be a false positive.
      const INN_STEMS = [
        'adol',
        'afil',
        'alox',
        'arudin',
        'ase',
        'axel',
        'azepam',
        'azosin',
        'barb',
        'bendazole',
        'buzone',
        'caine',
        'cillin',
        'conazole',
        'cort',
        'coxib',
        'dipine',
        'dronate',
        'fenac',
        'gliflozin',
        'gliptin',
        'grastim',
        'imus',
        'kinra',
        'lukast',
        'mab',
        'micin',
        'mustine',
        'mycin',
        'nacogalfa',
        'olol',
        'oxacin',
        'oxetine',
        'pamil',
        'parin',
        'peptin',
        'pramine',
        'prazole',
        'pride',
        'pril',
        'profen',
        'ridone',
        'sartan',
        'setron',
        'sone',
        'statin',
        'tecan',
        'tidine',
        'tinib',
        'tocin',
        'trexed',
        'triptan',
        'vaptan',
        'vastatin',
        'vir',
        'xaban',
        'zosin',
      ];

      const names =
        en.medical?.drug_name?.map((name) => name.toLowerCase()) ?? [];

      it('should have at least one name', () => {
        expect(names.length).toBeGreaterThan(0);
      });

      it.each(REAL_PRODUCTS)(
        'should not offer the real product %s',
        (product) => {
          expect(names).not.toContain(product.toLowerCase());
        }
      );

      it.each(SHADOWING_NAMES)('should not offer %s', (removed) => {
        expect(names).not.toContain(removed.toLowerCase());
      });

      it.each(INN_STEMS)('should not end a name in an INN stem: %s', (stem) => {
        const offenders = names.filter((name) => name.endsWith(stem));

        expect(offenders).toHaveLength(0);
      });
    });
  },
});
