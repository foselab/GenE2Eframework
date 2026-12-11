import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, sortByColumn, scrollHorizontally } from './UC3.1_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

test("UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC1", "Visualizzazione schede censimento con dati validi e ordinamento");

    await performValidLogin(page, null);
    await navigateToCensusSheet(page, reporter);
    await sortByColumn(page, 'stato', reporter);
    await scrollHorizontally(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});