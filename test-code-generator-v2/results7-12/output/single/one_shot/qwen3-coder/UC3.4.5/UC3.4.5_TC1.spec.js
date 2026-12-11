import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectDetailOperation, verifyGeneralDataAndHierarchy, navigateHierarchy } from './UC3.4.5_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheet as uc3Navigate } from '../UC3/UC3_TC1.functions.js';

import { navigateToCensusSheet, clickActionsButton } from '../UC3.4/UC3.4_TC1.functions.js';

test("UC3.4.5_TC1 - Visualizzazione dettaglio scheda censimento con dati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC1", "Visualizzazione dettaglio scheda censimento con dati validi");

    await performValidLogin(page, null);
    await uc3Navigate(page, null);
    await navigateToCensusSheet(page, null);
    await clickActionsButton(page, null);
    await selectDetailOperation(page, reporter);
    await verifyGeneralDataAndHierarchy(page, reporter);
    await navigateHierarchy(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});