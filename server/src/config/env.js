import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

// Load server/.env whatever folder the server is started from
dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)) });

export const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET || JWT_SECRET === 'change-me') {
  throw new Error('JWT_SECRET is not set. Copy server/.env.example to server/.env and give it a long random value.');
}
