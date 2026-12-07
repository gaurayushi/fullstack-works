import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import { afterAll, afterEach, beforeAll } from 'vitest';

let mongod: MongoMemoryServer;

beforeAll(async () => {
  // A real MongoDB running in memory: the tests exercise actual indexes,
  // unique constraints, and aggregation behaviour rather than a mock.
  mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri('jobnest-test'));
  // Unique indexes are built lazily, so force them before the suite relies on them.
  await Promise.all(Object.values(mongoose.models).map((m) => m.createIndexes()));
});

afterEach(async () => {
  // Wipe documents between tests but keep the indexes, so each test starts clean.
  const collections = mongoose.connection.collections;
  await Promise.all(Object.values(collections).map((c) => c.deleteMany({})));
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongod.stop();
});
