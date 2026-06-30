import { auth } from '../config/auth.js';
import { toNodeHandler } from 'better-auth/node';

export const authHandler = toNodeHandler(auth);
