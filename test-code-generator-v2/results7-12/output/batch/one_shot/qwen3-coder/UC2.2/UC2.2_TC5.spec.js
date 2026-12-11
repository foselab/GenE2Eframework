import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin, navigateToDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMaximumParameters, confirmSearchWithMaximumParameters } from './UC2.2_TC5.functions.js';

test("UC2.2_TC5 - Boundary test: ricerca con il massimo numero di parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC5", "Boundary test: ricerca con il massimo numero di parametri");

    await performValidLogin(page, reporter);
    await navigateToDashboard(page, reporter);
    await selectMaximumParameters(page, reporter);
    await confirmSearchWithMaximumParameters(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});