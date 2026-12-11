import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openUserMenu, selectItalianLanguage, verifyItalianAfterReload } from './UC5_TC1.functions.js';

test.describe('UC5_TC1: Selezione lingua italiana', () => {
  test('Selezione lingua italiana', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");

    await performLogin(page, null);

    await openUserMenu(page, reporter);

    await selectItalianLanguage(page, reporter);

    await verifyItalianAfterReload(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});
