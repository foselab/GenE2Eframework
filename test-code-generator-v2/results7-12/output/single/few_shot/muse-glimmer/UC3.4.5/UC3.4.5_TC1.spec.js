import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyCensusListVisible } from '../UC3.4/UC3.4_TC1.functions.js';

import { selectDetailOperation, verifyDetailDataPresence, navigateHierarchy } from './UC3.4.5_TC1.functions.js';

test("UC3.4.5_TC1 - Visualizzazione dettaglio scheda censimento con dati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC1", "Visualizzazione dettaglio scheda censimento con dati validi");

    await verifyCensusListVisible(page, null);

    await selectDetailOperation(page, reporter);
    await verifyDetailDataPresence(page, reporter);
    await navigateHierarchy(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});