import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC3 } from '../UC3.2/UC3.2_TC1.functions.js';

import { searchNonExistentName, confirmSearchNoResults, verifyFeedbackMessage } from './UC3.2.1_TC2.functions.js';

test("UC3.2.1_TC2 - Ricerca scheda censimento con nome non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC2", "Ricerca scheda censimento con nome non esistente");
    await ensurePreconditionUC3(page, reporter);
    await searchNonExistentName(page, reporter);
    await confirmSearchNoResults(page, reporter);
    await verifyFeedbackMessage(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});