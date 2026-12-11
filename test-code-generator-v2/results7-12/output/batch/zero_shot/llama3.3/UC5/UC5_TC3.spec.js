import { test, expect } from '@playwright/test';

import { selectUnsupportedLanguage, verifyUnsupportedLanguageError } from './UC5_TC3.functions.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC5_TC3: Selezione lingua non supportata', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC5_TC3', 'Selezione lingua non supportata');
  await loginWithValidCredentials(page, null);
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await selectUnsupportedLanguage(page, reporter);
  await verifyUnsupportedLanguageError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});