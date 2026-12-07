/**
 * Vercel serverless entry point.
 *
 * The long-running server in server/src/index.ts opens a database connection
 * once at boot. A serverless function has no boot: every request may land in a
 * fresh container, and the container is frozen between invocations. So the
 * connection is cached on globalThis and reused whenever the platform happens
 * to reuse the container — without it, each request would open a new pool and
 * quickly exhaust the Atlas connection limit.
 */
import mongoose from 'mongoose';
import { createApp } from '../server/dist/app.js';

const globalRef = globalThis;
globalRef.__jobnest ??= { conn: null, app: null };

// mongoose readyState: 0 disconnected · 1 connected · 2 connecting · 3 disconnecting
async function connect() {
  const { connection } = mongoose;

  if (connection.readyState === 1) return;

  // Already dialling — join that attempt rather than starting a second one.
  if (connection.readyState === 2) {
    await connection.asPromise();
    return;
  }

  /*
   * Reaching here means the connection is down. The cached promise cannot be
   * reused: it resolved successfully for a connection that has since dropped
   * (Atlas closes idle sockets, and a frozen container's socket dies with it).
   * Awaiting a stale resolved promise returns instantly and hands the request
   * a dead connection, so a fresh attempt is started instead.
   */
  globalRef.__jobnest.conn = mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 10_000,
    // Serverless containers are short-lived and numerous; a small pool per
    // container keeps the total under the Atlas free-tier cap.
    maxPoolSize: 5,
  });

  try {
    await globalRef.__jobnest.conn;
  } catch (err) {
    // Clear it so the next request retries instead of reusing a rejection.
    globalRef.__jobnest.conn = null;
    throw err;
  }
}

globalRef.__jobnest.app ??= createApp();

export default async function handler(req, res) {
  try {
    await connect();
  } catch (err) {
    console.error('[api] database connection failed:', err);
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ success: false, message: 'Database unavailable' }));
    return;
  }

  return globalRef.__jobnest.app(req, res);
}
