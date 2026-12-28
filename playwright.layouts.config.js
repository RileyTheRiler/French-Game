import { defineConfig } from '@playwright/test';
import journey from './playwright.journey.config.js';

const url = 'http://localhost:4195';

// Test the built site with the same browser and reduced motion as a full journey.
export default defineConfig({
    ...journey,
    testDir: './layouts',
    outputDir: 'test-results/layouts',
    timeout: 60_000,
    use: { ...journey.use, baseURL:url, viewport:{ width:320, height:736 } },
    webServer: { command:'npm run preview -- --port 4195 --strictPort', url, reuseExistingServer:false }
});
