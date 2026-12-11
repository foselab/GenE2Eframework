import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import {
  precondition_notAuthenticated,
  step1_enterCredentials,
  step2_clickLogin,
  step3_verifySuccess
} from '../UC1/UC1_TC1.functions.js';

export const precondition_loggedIn = async (page, reporter) => {
  await precondition_notAuthenticated(page, null);
  await step1_enterCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Utente autenticato con successo tramite UC1', true);
  }
};

export const step1_verifyHomePage = async (page, reporter) => {
  await expect(page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Home page della piattaforma visibile', true);
  }
};

export const step2_selectDashboard = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Sezione dashboard aperta correttamente', true);
  }
};