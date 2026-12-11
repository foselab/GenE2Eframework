import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import {
  precondition_notAuthenticated,
  step1_enterCredentials,
  step2_clickLogin,
  step3_verifySuccess
} from '../UC1/UC1_TC1.functions.js';

export const step1_loginAndVerifyDashboard = async (page, reporter) => {
  await precondition_notAuthenticated(page, null);
  await step1_enterCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);

  const sidebarPage = new SidebarPage(page);
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Autenticazione completata, dashboard principale visualizzata con sidebar accessibile', true);
  }
};

export const step2_openCensusSheetSection = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickCensusSheetLink();

  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 20000 });

  if (reporter) {
    reporter.addStep('Sezione schede censimento aperta correttamente, campo di ricerca visibile', true);
  }
};