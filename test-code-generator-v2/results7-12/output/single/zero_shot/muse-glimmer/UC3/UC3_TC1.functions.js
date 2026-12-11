import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const preconditionUC1 = async (page, reporter) => {
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e autenticati correttamente', true);
  }
};

export const clickCensusSheetMenu = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickCensusSheetLink();
  await expect(page).toHaveURL(/censustechsheet/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento', true);
  }
};