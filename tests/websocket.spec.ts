import { test } from '@playwright/test';
import { Logger, LogLevel } from '../src/logger';
import { validateMessage, MessageSchema } from '../src/utils/wsValidator';

const logger = new Logger('Test', LogLevel.DEBUG);
const WS_URL = process.env.WS_URL || 'ws://localhost:8080';

test('DataTroops POC - WebSocket Message Validation', async ({ page }) => {
    const stats = {
        valid: 0,
        invalid: 0,
        total: 0
    };

    let validationErrors: Array<{ messageNum: number; errors: string[] }> = [];

    page.on('websocket', (ws) => {
        logger.success(`WebSocket connected: ${ws.url()}`);

        ws.on('framereceived', (event) => {
            stats.total++;
            const payload = event.payload;

            try {
                const payloadString = typeof payload === 'string' ? payload : payload.toString();
                const data = JSON.parse(payloadString);

                const { isValid, errors } = validateMessage(data, MessageSchema);

                if (isValid) {
                    stats.valid++;
                    logger.debug(`Valid message #${stats.valid} (Total: #${stats.total})`, data);
                } else {
                    stats.invalid++;
                    validationErrors.push({
                        messageNum: stats.total,
                        errors: errors
                    });
                    logger.debug(`Invalid message #${stats.invalid} (Total: #${stats.total})`, {
                        data,
                        errors
                    });
                }
            } catch (error) {
                stats.invalid++;
                const errorMsg = `Failed to parse message #${stats.total}`;
                validationErrors.push({
                    messageNum: stats.total,
                    errors: [errorMsg]
                });
                logger.error(errorMsg, error);
            }
        });

        ws.on('close', () => {
            logger.warn('WebSocket connection closed');
            logger.info(
                `Final Summary: ${stats.valid} valid | ${stats.invalid} invalid | ${stats.total} total`
            );

            if (validationErrors.length > 0) {
                logger.warn(`\nValidation Errors Summary:`);
                validationErrors.forEach(({ messageNum, errors }) => {
                    logger.warn(`Message #${messageNum}: ${errors.join(', ')}`);
                });
            }
        });

        ws.on('socketerror', (error) => {
            logger.error('WebSocket error occurred', error);
        });
    });

    await page.goto('about:blank');

    await page.evaluate((url) => {
        const ws = new WebSocket(url);
        ws.addEventListener('error', (error) => {
            console.error('[DataTroops POC] WebSocket error:', error);
        });
    }, WS_URL);

    await new Promise(() => {});
});
