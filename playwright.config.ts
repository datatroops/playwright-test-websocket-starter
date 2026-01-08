import { defineConfig } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
    testDir: './tests',
    timeout: 0,
    expect: {
        timeout: 5000
    },
    reporter: 'list',
    use: {
        baseURL: 'http://localhost:8080'
    },
    webServer: {
        command: 'npx ts-node src/server.ts',
        port: 8080,
        reuseExistingServer: !process.env.CI,
        stdout: 'pipe',
        stderr: 'pipe'
    }
});
