import { isJWT } from 'validator';
import { expect, it } from 'vitest';
import { faker } from '../../../src';
import { fakeInternetJwt } from '../../../src/modules/internet/jwt';
import { testsFor } from '../../support/tests-for';

const refDate = '2020-01-01T00:00:00.000Z';

testsFor(fakeInternetJwt, {
  snapshots: (registry) => {
    registry
      .capture('noArgs', { refDate })
      .capture('with custom header', { header: { alg: 'ES256' }, refDate })
      .capture('with custom payload', { payload: { iss: 'Acme' }, refDate });
  },
  seeded: (fakerCore) => {
    it('should return a random jwt', () => {
      const jwt = fakeInternetJwt(fakerCore);

      expect(jwt).toBeTruthy();
      expect(jwt).toBeTypeOf('string');
      expect(jwt).toSatisfy(isJWT);
    });

    it('should return the header and payload values from the token', () => {
      const header = {
        kid: faker.string.alphanumeric(),
      };

      const payload = {
        nonce: faker.string.alphanumeric(),
      };

      const actual = fakeInternetJwt(fakerCore, { header, payload });

      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isJWT);

      const parts = actual.split('.');

      expect(
        JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'))
      ).toMatchObject(header);
      expect(
        JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'))
      ).toMatchObject(payload);
    });

    it('should return a default payload that becomes valid before it expires', () => {
      for (let i = 0; i < 20; i++) {
        const actual = fakeInternetJwt(fakerCore);
        const { iat, exp, nbf } = JSON.parse(
          Buffer.from(actual.split('.')[1], 'base64url').toString('utf8')
        ) as Record<'iat' | 'exp' | 'nbf', number>;

        expect(nbf).toBeGreaterThanOrEqual(iat);
        expect(nbf).toBeLessThanOrEqual(exp);
      }
    });
  },
});
