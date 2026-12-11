import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectMultipleComuni, confirmMultiComuneSearch } from './UC2.2_TC4.functions.js';

test("UC2.2_TC4 - Ricerca con selezione multipla di comuni", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC4", "Ricerca con selezione multipla di comuni");

    await loginToPlatform(page, null);
    await openDashboard(page, null);
    await selectMultipleComuni(page, reporter);
    await confirmMultiComuneSearch(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});