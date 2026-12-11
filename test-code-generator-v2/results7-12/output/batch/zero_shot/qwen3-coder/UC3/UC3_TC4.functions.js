import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const verifyCensusSheetSectionElements = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione delle schede censimento');
  }
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickCensusSheetLink();
  
  if (reporter) {
    reporter.addStep('Verifica la presenza di tutti gli elementi previsti (es. tabella, filtri, pulsanti)');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  // Verify key elements are present
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailAreaTab).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.uploadButton).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.actionDropdown).toBeVisible({ timeout: 10000 });
};