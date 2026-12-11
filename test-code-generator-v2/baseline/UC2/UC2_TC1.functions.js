import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const openDashboard = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  const navbarPage = new NavbarPage(page);

  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La home page della piattaforma è visibile con il menu utente', true);
  }

  await sidebarPage.clickDashboardLink();
  await expect(page).toHaveURL(/dashboard/i, { timeout: 20000 });
  await expect(sidebarPage.dashboardLink).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La sezione della dashboard è aperta', true);
  }
};
