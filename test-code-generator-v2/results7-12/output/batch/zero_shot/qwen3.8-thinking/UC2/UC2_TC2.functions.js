import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const step1_accessAsUnregistered = async (page, reporter) => {
  await page.goto(process.env.E2E_HOME_URL);
  const sidebarPage = new SidebarPage(page);
  await expect(sidebarPage.dashboardLink).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('La home page è visibile ma senza accesso alle funzioni riservate', true);
  }
};

export const step2_tryDirectDashboardAccess = async (page, reporter) => {
  await page.goto(process.env.E2E_DASHBOARD_URL);
  await expect(page).not.toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Viene richiesta la registrazione o il login per procedere', true);
  }
};