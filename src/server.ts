import { WebSocketServer, WebSocket } from 'ws';
import { Logger, LogLevel } from './logger';
import { PORT } from './config';
import {
    generateMessage,
    generateMalformedMessage,
    MalformedMessage
} from './utils/messageGenerator';
import { Message } from './utils/wsValidator';

const logger = new Logger('Server', LogLevel.DEBUG);

const wss = new WebSocketServer({ port: PORT });

logger.banner('DataTroops WebSocket POC - Server Started');
logger.info(`Listening on port ${PORT}`);

wss.on('connection', (ws: WebSocket) => {
    logger.success('Client connected');
    let messageCount = 0;

    const intervalId = setInterval(() => {
        try {
            messageCount++;
            const messageId = messageCount;

            let message: Message | MalformedMessage;

            if (messageCount % 4 === 0) {
                message = generateMalformedMessage(messageId);
            } else {
                message = generateMessage(messageId);
            }

            ws.send(JSON.stringify(message));
        } catch (error) {
            logger.error('Failed to send message', error);
        }
    }, 1000);

    ws.on('close', () => {
        clearInterval(intervalId);
    });
});
