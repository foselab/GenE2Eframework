import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { selectItalianLanguage, verifyItalianLanguageSelected } from './UC5_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';
// modified here
import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

test('UC5_TC1: Selezione lingua italiana', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC5_TC1", "Selezione lingua italiana");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);

  const navbarPage = new NavbarPage(page);
  await navbarPage.clickUserIcon();
  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Accedi al portale e clicca sul proprio nome utente in alto a destra', true);
  }

  await selectItalianLanguage(page, reporter);
  await verifyItalianLanguageSelected(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});