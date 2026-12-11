import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchWithMultipleComuni } from './UC2.2_TC4.functions.js';

test.describe('UC2.2_TC4: Ricerca con selezione multipla di comuni', () => {
  test('Ricerca con selezione multipla di comuni', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC4", "Ricerca con selezione multipla di comuni");

    await searchWithMultipleComuni(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});