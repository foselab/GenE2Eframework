import { test, expect } from '@playwright/test';

import { selectEnglishLanguage, verifyEnglishLanguageSelected } from './UC5_TC2.functions.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC5_TC2: Selezione lingua inglese', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC5_TC2', 'Selezione lingua inglese');
  await loginWithValidCredentials(page, null);
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await selectEnglishLanguage(page, reporter);
  await verifyEnglishLanguageSelected(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});