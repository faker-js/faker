import { expect, it } from 'vitest';
import { fakeDatabaseMongodbObjectId } from '../../../src/modules/database/mongodb-object-id';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatabaseMongodbObjectId, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should generate a MongoDB ObjectId value', () => {
      const generateObjectId = fakeDatabaseMongodbObjectId(fakerCore);
      expect(generateObjectId).toBeTypeOf('string');
    });
  },
});
