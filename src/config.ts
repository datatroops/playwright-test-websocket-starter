import * as dotenv from 'dotenv';
dotenv.config();

export const PORT = parseInt(process.env.PORT || '8080');
export const WS_URL = process.env.WS_URL || 'ws://localhost:8080';
