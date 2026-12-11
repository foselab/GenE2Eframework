import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectDeleteOperation, confirmDeleteOperation } from './UC3.4.2_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheet as uc3Navigate } from '../UC3/UC3_TC1.functions.js';

import { navigateToCensusSheet } from '../UC3.4/UC3.4_TC1.functions.js';

test("UC3.4.2_TC1 - Elimina scheda censimento con conferma", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC1", "Elimina scheda censimento con conferma");

    await performValidLogin(page, null);
    await uc3Navigate(page, null);
    await navigateToCensusSheet(page, null);
    
    await selectDeleteOperation(page, reporter);
    await confirmDeleteOperation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});