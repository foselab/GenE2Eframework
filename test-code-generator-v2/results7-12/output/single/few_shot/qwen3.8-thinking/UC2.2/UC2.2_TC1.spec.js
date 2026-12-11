import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, openDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectSearchParameters, confirmSearch, viewFacilityDetails } from './UC2.2_TC1.functions.js';

test('UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.2_TC1', 'Ricerca impianti di illuminazione con parametri validi');

    await loginToPlatform(page, reporter);
    await openDashboard(page, reporter);
    await selectSearchParameters(page, reporter);
    await confirmSearch(page, reporter);
    await viewFacilityDetails(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});