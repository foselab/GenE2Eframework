import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenCensusSheet = async (page, reporter) => {
  await performLogin(page, null);

  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La dashboard principale è visualizzata con la sessione autenticata', true);
  }

  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickCensusSheetLink();

  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 20000 });

  if (reporter) {
    reporter.addStep('La sezione delle schede censimento è aperta', true);
  }
};
