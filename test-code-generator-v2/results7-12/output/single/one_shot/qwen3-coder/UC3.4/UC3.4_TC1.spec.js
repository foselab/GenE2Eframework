import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, clickActionsButton } from './UC3.4_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheet as uc3Navigate } from '../UC3/UC3_TC1.functions.js';

test("UC3.4_TC1 - Visualizzazione azioni disponibili sulla scheda censimento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC1", "Visualizzazione azioni disponibili sulla scheda censimento");

    await performValidLogin(page, null);
    await uc3Navigate(page, null);
    await navigateToCensusSheet(page, reporter);
    await clickActionsButton(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});