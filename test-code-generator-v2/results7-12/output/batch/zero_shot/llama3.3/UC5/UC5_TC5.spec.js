import { test, expect } from '@playwright/test';

import { selectLanguageWithSpecialCharacters, verifyLanguageWithSpecialCharactersError } from './UC5_TC5.functions.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC5_TC5: Selezione lingua con caratteri speciali', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC5_TC5', 'Selezione lingua con caratteri speciali');
  await loginWithValidCredentials(page, null);
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await selectLanguageWithSpecialCharacters(page, reporter);
  await verifyLanguageWithSpecialCharactersError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});