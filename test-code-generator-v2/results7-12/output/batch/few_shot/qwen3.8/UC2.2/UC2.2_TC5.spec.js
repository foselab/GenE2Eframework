import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMaxParameters, confirmMaxParameterSearch } from './UC2.2_TC5.functions.js';

test("UC2.2_TC5 - Boundary test: ricerca con il massimo numero di parametri", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC5", "Boundary test: ricerca con il massimo numero di parametri");

    await loginToPlatform(page, null);
    await openDashboard(page, null);
    await selectMaxParameters(page, reporter);
    await confirmMaxParameterSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});