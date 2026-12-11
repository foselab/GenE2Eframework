import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectItalianLanguage } from './UC5_TC1.functions.js';

test.describe('UC5_TC1: Selezione lingua italiana', () => {
  test('Selezione lingua italiana', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");

    await selectItalianLanguage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});