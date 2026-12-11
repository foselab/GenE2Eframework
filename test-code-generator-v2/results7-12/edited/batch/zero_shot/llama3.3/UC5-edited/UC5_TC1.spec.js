import { test, expect } from '@playwright/test';

import { selectItalianLanguage, verifyItalianLanguageSelected } from './UC5_TC1.functions.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';
// modified here
import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

test('UC5_TC1: Selezione lingua italiana', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC5_TC1', 'Selezione lingua italiana');
  await loginWithValidCredentials(page, null);
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await selectItalianLanguage(page, reporter);
  await verifyItalianLanguageSelected(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});