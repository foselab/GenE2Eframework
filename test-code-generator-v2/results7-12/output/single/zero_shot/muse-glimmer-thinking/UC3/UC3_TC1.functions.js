import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { ensureNotAuthenticated, insertCredentials, clickLogin, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const authenticateUser = async (page, reporter) => {
  await ensureNotAuthenticated(page, null);
  await insertCredentials(page, null);
  await clickLogin(page, null);
  await verifySuccess(page, null);

  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

  const sidebar = new SidebarPage(page);
  await expect(sidebar.dashboardLink).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Dashboard link is visible', true);
  }
};

export const openCensusSheetSection = async (page, reporter) => {
  const sidebar = new SidebarPage(page);
  await expect(sidebar.censusSheetLink).toBeVisible({ timeout: 10000 });
  await sidebar.clickCensusSheetLink();

  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Census sheet search input is visible', true);
  }
};