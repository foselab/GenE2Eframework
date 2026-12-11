import { test, expect } from '@playwright/test';

import { loginAndOpenDashboard } from '../UC2/UC2_TC1.functions.js';

import { selectComuneAndSearchParameters, confirmSearch, viewInstallationDetails } from './UC2.2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.2_TC1: Ricerca impianti di illuminazione con parametri validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC2.2_TC1", "Ricerca impianti di illuminazione con parametri validi");

  await loginAndOpenDashboard(page, reporter);
  await selectComuneAndSearchParameters(page, reporter);
  await confirmSearch(page, reporter);
  await viewInstallationDetails(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});