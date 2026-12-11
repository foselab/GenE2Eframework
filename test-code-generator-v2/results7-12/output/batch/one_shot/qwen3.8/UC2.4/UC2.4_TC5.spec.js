import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAsRegisteredUser, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { searchAndSelectCities, searchAndSelectKPI, confirmAndVerifyUsability } from './UC2.4_TC5.functions.js';

test("UC2.4_TC5 - Usabilità: selezione dei comuni e KPI tramite ricerca", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC5", "Usabilità: selezione dei comuni e KPI tramite ricerca");

    await loginAsRegisteredUser(page, null);
    await openDashboard(page, null);
    await searchAndSelectCities(page, reporter);
    await searchAndSelectKPI(page, reporter);
    await confirmAndVerifyUsability(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});