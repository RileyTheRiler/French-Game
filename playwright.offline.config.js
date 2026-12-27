import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './pwa',
    reporter: 'list',
    timeout: 60_000,
    workers: 1,
    use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4187',
        launchOptions: { executablePath: process.env.CHROMIUM_PATH }
    },
    webServer: {
        command: 'npm run preview -- --port 4187 --strictPort',
        url: 'http://localhost:4187',
        reuseExistingServer: false
    }
});
