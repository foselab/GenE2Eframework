import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openDashboard } from '../UC2/UC2_TC1.functions.js';

import {
  selectValidSearchParameters,
  confirmSearch,
  viewIlluminationDetails
} from './UC2.2_TC1.functions.js';

test.describe('UC2.2_TC1: Ricerca impianti di illuminazione con parametri validi', () => {
  test('Ricerca impianti di illuminazione con parametri validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC1", "Ricerca impianti di illuminazione con parametri validi");

    await performLogin(page, null);

    await openDashboard(page, null);

    await selectValidSearchParameters(page, reporter);

    await confirmSearch(page, reporter);

    await viewIlluminationDetails(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});