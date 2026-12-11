import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { precondition as uc1Precondition } from '../UC1/UC1_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc1Precondition(page, null);
  if (reporter) { reporter.addStep('Precondition UC1 executed: base URL opened', true); }
};

export const step1 = async (page, reporter) => {
  await page.goto(process.env.E2E_HOME_URL);
  await expect(page).toHaveURL(process.env.E2E_HOME_URL, { timeout: 10000 });
  const sidebar = new SidebarPage(page);
  await expect(sidebar.dashboardLink).toBeHidden({ timeout: 10000 });
  if (reporter) { reporter.addStep('Home page visible without access to reserved functions', true); }
};

export const step2 = async (page, reporter) => {
  await page.goto(process.env.E2E_DASHBOARD_URL);
  await expect(page).toHaveURL(process.env.E2E_LOGIN_URL, { timeout: 10000 });
  if (reporter) { reporter.addStep('Access to dashboard denied, login requested', true); }
};