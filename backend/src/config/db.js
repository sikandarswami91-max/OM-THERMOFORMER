import mongoose from 'mongoose';

let isConnected = false;
let listenersBound = false;

function bindConnectionEvents() {
  if (listenersBound) return;
  listenersBound = true;

  mongoose.connection.on('connected', () => {
    isConnected = true;
    console.log('[DB] MongoDB Atlas connection established.');
  });

  mongoose.connection.on('disconnected', () => {
    isConnected = false;
    console.warn('[DB] MongoDB Atlas disconnected.');
  });

  mongoose.connection.on('error', (error) => {
    isConnected = false;
    console.error('[DB] MongoDB connection error:', error?.message || error);
  });
}

/**
 * Connects to MongoDB Atlas using process.env.MONGO_URI.
 * If MONGO_URI is not configured, leaves Mongoose disconnected so the API
 * automatically uses the safe local JSON fallback store without crashing.
 */
export async function connectDatabase() {
  const mongoUri = (process.env.MONGO_URI || '').trim();
  if (!mongoUri) {
    console.warn(
      '[DB] MONGO_URI is not set. Running with local server-side JSON storage fallback until MongoDB Atlas is configured.'
    );
    return false;
  }

  bindConnectionEvents();

  try {
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 8000,
    });
    isConnected = true;
    return true;
  } catch (error) {
    isConnected = false;
    console.error('[DB] Failed to connect to MongoDB Atlas:', error?.message || error);
    return false;
  }
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
  isConnected = false;
}

export function isMongoReady() {
  return isConnected && mongoose.connection.readyState === 1;
}

export function getDatabaseStatus() {
  if (isMongoReady()) return 'mongodb';
  return (process.env.MONGO_URI || '').trim() ? 'mongodb-disconnected' : 'local-fallback';
}
