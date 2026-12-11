import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPage, verifyCensusSheetPageOpened } from '../UC3/UC3_TC1.functions.js';

import { searchWithValidName, confirmSearch, viewCensusSheetDetails } from './UC3.2.1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.2.1_TC1: Ricerca scheda censimento per nome con risultati validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC3.2.1_TC1", "Ricerca scheda censimento per nome con risultati validi");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openCensusSheetPage(page, reporter);
  await verifyCensusSheetPageOpened(page, reporter);
  await searchWithValidName(page, reporter);
  await confirmSearch(page, reporter);
  await viewCensusSheetDetails(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});