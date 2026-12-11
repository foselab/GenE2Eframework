import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const openDashboard = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);

  if (reporter) {
    reporter.addStep('Seleziona la voce di menù relativa alla dashboard', true);
  }

  await sidebarPage.clickDashboardLink();

  if (reporter) {
    reporter.addStep('La sezione della dashboard si apre correttamente', true);
  }

  await expect(page).toHaveURL(process.env.E2E_DASHBOARD_URL, { timeout: 10000 });
};