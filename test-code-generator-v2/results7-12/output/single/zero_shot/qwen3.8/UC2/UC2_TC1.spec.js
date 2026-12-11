import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from './UC2_TC1.functions.js';

test.describe('UC2_TC1: Apertura della dashboard con utente autorizzato', () => {
  test('Apertura della dashboard con utente autorizzato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC1", "Apertura della dashboard con utente autorizzato");

    await performLogin(page, reporter);

    await openDashboard(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});