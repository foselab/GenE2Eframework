import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { attemptUnauthorizedAccess, verifyAuthorizationError } from './UC4_TC2.functions.js';

test.describe('UC4_TC2: Apertura modulo SAVE senza autorizzazione', () => {
  test('Apertura modulo SAVE senza autorizzazione', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC2", "Apertura modulo SAVE senza autorizzazione");

    await performValidLogin(page, null);
    await attemptUnauthorizedAccess(page, reporter);
    await verifyAuthorizationError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});