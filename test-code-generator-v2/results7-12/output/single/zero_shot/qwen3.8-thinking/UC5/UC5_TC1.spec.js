import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  precondition_login,
  step1_clickUserIcon,
  step2_selectItalian,
  step3_verifyItalian
} from './UC5_TC1.functions.js';

test.describe('UC5_TC1 - Selezione lingua italiana', () => {
  test('Selezione lingua italiana', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC5_TC1', 'Selezione lingua italiana');

    await precondition_login(page, reporter);
    await step1_clickUserIcon(page, reporter);
    await step2_selectItalian(page, reporter);
    await step3_verifyItalian(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});