import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import { downloadPdf } from './UC2.1_TC1.functions.js';

test.describe('UC2.1_TC1: Download PDF con successo', () => {
  test('Download PDF con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.1_TC1", "Download PDF con successo");

    await performLogin(page, null);

    await openDashboard(page, null);

    await downloadPdf(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});