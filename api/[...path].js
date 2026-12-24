import { createApiApp } from '../backend/src/app.js';
import { connectDatabase } from '../backend/src/config/db.js';

const app = createApiApp();
let connection;

export default async function handler(req, res) {
  const mongoConfigured = Boolean((process.env.MONGO_URI || '').trim());

  if (mongoConfigured) {
    connection ||= connectDatabase();
    const connected = await connection;
    if (!connected) {
      connection = undefined;
      return res.status(503).json({ success: false, message: 'Database unavailable.' });
    }
  } else {
    // Vercel function filesystems are not persistent. Never save enquiries there.
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) ||
        /^\/api\/(admin|enquiries|contact)(\/|$)/.test(pathname)) {
      return res.status(503).json({ success: false, message: 'MongoDB configuration is required.' });
    }
  }

  return app(req, res);
}
