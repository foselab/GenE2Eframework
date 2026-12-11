import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, searchAndSelectCities, selectKPIViaFilter, confirmAndVerifyChart } from './UC2.4_TC5.functions.js';

test('UC2.4_TC5 - Usabilità: selezione dei comuni e KPI tramite ricerca', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.4_TC5', 'Usabilità: selezione dei comuni e KPI tramite ricerca');

    await preconditionUC2(page, reporter);
    await searchAndSelectCities(page, reporter);
    await selectKPIViaFilter(page, reporter);
    await confirmAndVerifyChart(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});