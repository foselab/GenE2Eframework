import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMultipleCommunes, confirmSearchForMultipleCommunes } from './UC2.2_TC4.functions.js';

test("UC2.2_TC4 - Ricerca con selezione multipla di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC4", "Ricerca con selezione multipla di comuni");

    await performValidLogin(page, reporter);
    await navigateToDashboard(page, reporter);
    await selectMultipleCommunes(page, reporter);
    await confirmSearchForMultipleCommunes(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});