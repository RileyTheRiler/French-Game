import { defineConfig, devices } from '@playwright/test';

// Optional release audit. Each browser starts empty and plays an entire course.
export default defineConfig({
    testDir: './journey',
    outputDir: 'test-results/journey',
    reporter: 'list',
    workers: 2,
    fullyParallel: true,
    timeout: 15 * 60 * 1000,
    use: {
        ...devices['Desktop Chrome'],
        baseURL: 'http://localhost:4194',
        reducedMotion: 'reduce',
        launchOptions: { executablePath: process.env.CHROMIUM_PATH },
        serviceWorkers: 'block',
        actionTimeout: 10_000,
        screenshot: 'only-on-failure'
    },
    webServer: {
        command: 'npm run preview -- --port 4194 --strictPort',
        url: 'http://localhost:4194',
        reuseExistingServer: false
    }
});
