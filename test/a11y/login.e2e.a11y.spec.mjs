import fs from 'node:fs';
import { createRequire } from 'node:module';
import { browser, $, expect } from '@wdio/globals';

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

describe('Login Page - Accessibility & Failed Login', () => {
    it('should have no critical or serious accessibility violations on login', async () => {
        await browser.url('/login');
        await $('button[data-testid="login-button"]').waitForDisplayed();

        await browser.execute(axeSource);
        const results = await browser.execute(() => {
            return new Promise((resolve, reject) => {
                window.axe.run((err, axeResults) => {
                    if (err) {
                        reject(err);
                        return;
                    }
                    resolve(axeResults);
                });
            });
        });

        const blockingViolations = results.violations.filter((v) =>
            ['critical', 'serious'].includes(v.impact)
        );

        expect(blockingViolations).toHaveLength(0);
    });

    it('should display an error message for invalid credentials', async () => {
        await browser.url('/login');

        await $('input[data-testid="username-input"]').setValue('wrongUser');
        await $('input[data-testid="username-password"]').setValue('wrongPass');
        await $('button[data-testid="login-button"]').click();

        const errorMessage = await $('div[data-testid="error-message"]').getText();
        expect(errorMessage).toBe('Invalid username or password.');
    });
});