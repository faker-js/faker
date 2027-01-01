import { describe, expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeHelpersFromRegExp } from '../../../src/modules/helpers/from-reg-exp';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersFromRegExp, {
  snapshots: (registry) => {
    registry
      .capture('with static string', 'Hello World!')
      .capture('with static RegExp', /Hello World!/)
      .capture('with dynamic string', '[A-D0-9]-[A-D0-9]-A')
      .capture('with dynamic RegExp', /[A-D0-9]-[A-D0-9]-A/)
      .capture('with wildcard character', /./)
      .capture('with wildcard character and quantifier', /.{3}/)
      .capture('with wildcard character and min max quantifier', /.{1,5}/)
      .capture('with optional character', /A?-[A-D0-9]?-[a-d0-4]?/)
      .capture('with optional repetition', /A*-[A-D0-9]*-[a-d0-4]*/)
      .capture('with required repetition', /A+-[A-D0-9]+-[a-d0-4]+/)
      .capture('with quantifier', /A{2}-[A-D0-9]{4}-[a-d0-4]{6}/)
      .capture('with quantifier ranges', /A{2,6}-[A-D0-9]{4,6}-[a-d0-4]{6,8}/)
      .capture('with case insensitive flag', /[A-D0-9]{10}/i)
      .capture('with negation and case insensitive flag', /[^a-t0-7]{10}/i)
      .capture('with negation', /[^A-Za-y0-9]{10}/)
      .capture('with failOnUnknown enabled', /^[A-Z]{4}-[0-9]{4}$/, {
        failOnUnknown: true,
      });
  },
  seeded: (fakerCore) => {
    describe('single character patterns', () => {
      it('handles case sensitive characters', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /w/);

        expect(actual).toHaveLength(1);
        expect(actual).not.toContain('W');
        expect(actual).toBe('w');
        expect(actual).toMatch(/^w$/);
      });

      it('handles case insensitive characters', () => {
        const set = new Set<string>();
        for (let i = 0; i < 100; i++) {
          const actual = fakeHelpersFromRegExp(fakerCore, /w/i);

          expect(actual).toHaveLength(1);
          expect(actual).toMatch(/^W$/i);
          set.add(actual);
        }

        expect(set.size).toBe(2);
      });

      it('handles case insensitive symbols', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /%/i);

        expect(actual).toHaveLength(1);
        expect(actual).toBe('%');
        expect(actual).toMatch(/^%$/i);
      });

      it('handles the wildcard character', () => {
        const set = new Set<string>();
        for (let i = 0; i < 100; i++) {
          const actual = fakeHelpersFromRegExp(fakerCore, /./);

          expect(actual).toHaveLength(1);
          expect(actual).toMatch(/^.$/);
          set.add(actual);
        }

        expect(set.size).toBeGreaterThan(5);
      });

      it('handles repeated wildcard characters', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /../);

        expect(actual).toHaveLength(2);
        expect(actual).toMatch(/^..$/);
        expect(actual).not.toBe('..');
      });

      it('handles repeated case insensitive characters', () => {
        const set = new Set<string>();
        for (let i = 0; i < 100; i++) {
          const actual = fakeHelpersFromRegExp(fakerCore, /ww/i);

          expect(actual).toHaveLength(2);
          expect(actual).toMatch(/^ww$/i);
          set.add(actual);
        }

        expect(set.size).toBeGreaterThan(1);
      });
    });

    describe('fixed length patterns', () => {
      it('handles case sensitive characters', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /w{100}/);

        expect(actual).toHaveLength(100);
        expect(actual).not.toContain('W');
        expect(actual).toContain('w');
        expect(actual).toBe('w'.repeat(100));
        expect(actual).toMatch(/^w{100}$/);
      });

      it('handles case insensitive characters', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /w{100}/i);

        expect(actual).toHaveLength(100);
        expect(actual).toContain('W');
        expect(actual).toContain('w');
        expect(actual).toMatch(/^W{100}$/i);
      });

      it('handles case insensitive symbols', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /%{100}/i);

        expect(actual).toHaveLength(100);
        expect(actual).toBe('%'.repeat(100));
        expect(actual).toMatch(/^%{100}$/);
      });

      it('handles the wildcard character', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /.{100}/);

        expect(actual).toHaveLength(100);
        expect(actual).toMatch(/^.{100}$/);

        const set = new Set(actual);

        expect(set.size).toBeGreaterThan(5);
      });
    });

    describe('length range patterns', () => {
      it('handles case sensitive characters', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /w{5,10}/);

        expect(actual.length).toBeGreaterThanOrEqual(5);
        expect(actual.length).toBeLessThanOrEqual(10);
        expect(actual).not.toContain('W');
        expect(actual).toContain('w');
        expect(actual).toMatch(/^w{5,10}$/);
      });

      it('handles case insensitive characters', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /w{50,100}/i);

        expect(actual.length).toBeGreaterThanOrEqual(50);
        expect(actual.length).toBeLessThanOrEqual(100);
        expect(actual).toContain('W');
        expect(actual).toContain('w');
        expect(actual).toMatch(/^W{50,100}$/i);
      });

      it('handles case insensitive symbols', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /%{50,100}/i);

        expect(actual.length).toBeGreaterThanOrEqual(50);
        expect(actual.length).toBeLessThanOrEqual(100);
        expect(actual).toMatch(/^%{50,100}$/);
      });

      it('handles the wildcard character', () => {
        const actual = fakeHelpersFromRegExp(fakerCore, /.{50,100}/);

        expect(actual.length).toBeGreaterThanOrEqual(50);
        expect(actual.length).toBeLessThanOrEqual(100);
        expect(actual).toMatch(/^.{50,100}$/);

        const set = new Set(actual);

        expect(set.size).toBeGreaterThan(5);
      });
    });

    it('creates a numerical range', () => {
      const actual = fakeHelpersFromRegExp(fakerCore, 'Hello[0-9]');

      expect(actual).toMatch(/^Hello[0-9]$/);
    });

    it('deals with multiple tokens in one string', () => {
      const actual = fakeHelpersFromRegExp(
        fakerCore,
        'Test#{5}%{2,5}Testing*[1-5]{10}END'
      );

      expect(actual).toMatch(/^Test#{5}%{2,5}Testing*[1-5]{10}END$/);
    });

    it('throws error when min > max outside set', () => {
      expect(() => fakeHelpersFromRegExp(fakerCore, '#{10,5}')).toThrow();
    });

    it('throws error when min > max in set', () => {
      expect(() =>
        fakeHelpersFromRegExp(fakerCore, '[a-z0-9]{10,5}')
      ).toThrow();
    });

    it('deals with RegExp object', () => {
      const actual = fakeHelpersFromRegExp(
        fakerCore,
        /[A-D0-9]{4}-[A-D0-9]{4}/
      );

      expect(actual).toMatch(/^[A-D0-9]{4}-[A-D0-9]{4}$/);
    });

    it('doesnt include negated characters', () => {
      const actual = fakeHelpersFromRegExp(fakerCore, /[^a-t0-9]{4}/i);

      expect(actual).toHaveLength(4);
      expect(actual).toMatch(/[^a-t0-9]{4}/);
    });

    it('doesnt include negated dashes', () => {
      const actual = fakeHelpersFromRegExp(fakerCore, '[^-0-9]{100}');

      expect(actual).toMatch(/^[a-zA-Z]{100}$/);
    });

    it('doesnt include negated characters in either case with the case insensitive flag', () => {
      const actual = fakeHelpersFromRegExp(fakerCore, /[^a-z]{100}/i);

      expect(actual).toMatch(/^[0-9]{100}$/);
    });

    it('handles case insensitive flags', () => {
      const actual = fakeHelpersFromRegExp(
        fakerCore,
        /[A-D0-9]{4}-[A-D0-9]{4}/i
      );

      expect(actual).toHaveLength(9);
      expect(actual).toMatch(/^[A-D0-9]{4}-[A-D0-9]{4}$/i);
    });

    it('hides regex wrapper characters', () => {
      const actual = fakeHelpersFromRegExp(fakerCore, /^^foo$$/i);

      expect(actual).toHaveLength(3);
      expect(actual).toMatch(/^foo$/i);
    });

    it('throws error when character range is out of order', () => {
      expect(() => fakeHelpersFromRegExp(fakerCore, '[z-a]')).toThrow(
        FakerError
      );
    });

    describe('failOnUnknown option', () => {
      it.each([
        ['anchored RegExp', /^[A-Z]{3}-[0-9]{4}$/],
        ['empty RegExp anchors', /^$/],
        ['multiple RegExp anchors', /^^foo$$/i],
        ['case insensitive class', /[A-D0-9]{6}/i],
        ['negated class with dash', /[^-0-9a-z]{5}/],
        ['leading dash in class', /[-a-z]{4}/],
        ['trailing dash in class', /[a-z-]{4}/],
        ['dash only class', /[-]{3}/],
        ['wildcard with quantifier', /.{4}/],
        ['optional quantifier', /Joh?n/],
        ['zero-or-more quantifier', /ABC*DE/],
        ['one-or-more quantifier', /bee+p/],
        ['mixed string template', 'Test#{5}%{2,5}[1-5]{3}END'],
        ['empty string', ''],
      ])(
        'accepts supported pattern (%s) when failOnUnknown is true',
        (_label, pattern) => {
          const actual = fakeHelpersFromRegExp(fakerCore, pattern, {
            failOnUnknown: true,
          });

          expect(actual).toMatch(
            pattern instanceof RegExp ? pattern : new RegExp(`^${pattern}$`)
          );
        }
      );

      it.each([
        ['non-capturing group', /^(?:cat|dog)$/],
        ['OpenAPI numeric pattern', /^-?(?:0|[1-9]\d*)(?:\.\d+)?$/],
        ['string with non-capturing group', '[A-Z]{4}-(?:foo|bar)'],
        ['capturing group', /(foo)/],
        ['positive lookahead', /foo(?=bar)/],
        ['negative lookahead', /foo(?!bar)/],
        ['positive lookbehind', /(?<=foo)bar/],
        ['negative lookbehind', /(?<!foo)bar/],
        ['named capturing group', /(?<word>foo)/],
        ['alternation in RegExp', /cat|dog/],
        ['alternation in string', 'cat|dog'],
        ['unmatched closing parenthesis', 'foo)bar'],
        ['unmatched closing bracket', 'foo]bar'],
        ['POSIX-like bracket class', '[[:digit:]]'],
        ['digit escape', /\d{3}/],
        ['word escape', /\w+/],
        ['whitespace escape', /\s/],
        ['word boundary escape', /\bword\b/],
        ['escaped dot', /a\.b/],
        ['escaped slash', /a\/b/],
        ['escaped trailing dollar', /a\$/],
        ['escaped backslash before anchor', /a\\$/],
        ['trailing lone backslash', '\\'],
        ['escape inside character class', /[\d]/],
        ['escape as range end inside character class', /[a-\d]/],
        ['string-form anchors', '^[0-9]{3}$'],
        ['mid-pattern caret in RegExp', /foo^bar/],
        ['mid-pattern dollar in RegExp', /foo$bar/],
        ['standalone ?', '?abc'],
        ['standalone *', '*abc'],
        ['standalone +', '+abc'],
        ['standalone {n}', '{2}abc'],
        ['standalone {min,max}', '{1,3}abc'],
        ['standalone {min,}', '{2,}abc'],
        ['lazy +?', /a+?/],
        ['lazy *?', /a*?/],
        ['lazy ??', /a??/],
        ['lazy {n}?', /a{2}?/],
        ['lazy {min,max}?', /[a-z]{1,3}?/],
        ['open-ended {min,} on literal', /a{2,}/],
        ['open-ended {min,} on class', /[0-9]{1,}/],
        ['chained + quantifiers', 'a++'],
        ['chained brace quantifiers', 'a{2}{3}'],
        ['unterminated character class', '[a-z'],
        ['empty character class', '[]'],
        ['empty negated character class', '[^]'],
      ])(
        'throws FakerError for unsupported token (%s) when failOnUnknown is true',
        (_label, pattern) => {
          expect(() =>
            fakeHelpersFromRegExp(fakerCore, pattern, { failOnUnknown: true })
          ).toThrow(FakerError);
        }
      );

      it('keeps unsupported tokens literal by default (failOnUnknown: false)', () => {
        expect(fakeHelpersFromRegExp(fakerCore, /^(?:cat|dog)$/)).toBe(
          '(?:cat|dog)'
        );
        expect(
          fakeHelpersFromRegExp(fakerCore, '[A-Z]{4}-(?:foo|bar)')
        ).toMatch(/^[A-Z]{4}-\(\?:foo\|bar\)$/);
        expect(fakeHelpersFromRegExp(fakerCore, '^[0-9]{3}$')).toMatch(
          /^\^[0-9]{3}\$$/
        );
        expect(fakeHelpersFromRegExp(fakerCore, /a{2,}/)).toBe('a{2,}');
        expect(fakeHelpersFromRegExp(fakerCore, '[a-z')).toBe('[a-z');
        expect(fakeHelpersFromRegExp(fakerCore, '[]')).toBe('[]');
        expect(fakeHelpersFromRegExp(fakerCore, /a\db/)).toBe('a\\db');
        expect(fakeHelpersFromRegExp(fakerCore, /a\$/)).toBe('a\\$');
      });
    });
  },
});
