import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchCensusSheetByName = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Inserisci un nome valido nella barra di ricerca');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 10000 });
  await censusSheetPage.searchInput.fill('Abriola');
  
  if (reporter) {
    reporter.addStep('Conferma la ricerca');
  }
  
  await censusSheetPage.searchInput.press('Enter');
  await page.waitForLoadState('networkidle');
  
  if (reporter) {
    reporter.addStep('I risultati della ricerca vengono visualizzati');
  }
  
  await expect(censusSheetPage.page.locator('table tbody tr')).toHaveCount(1, { timeout: 10000 });
};

export const viewCensusSheetDetails = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Visualizza i dettagli delle schede censimento trovate');
  }
  
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.waitForDetailPage();
  
  if (reporter) {
    reporter.addStep('Le informazioni sono complete e corrette');
  }
  
  // Verify that the detail page is in read-only mode
  expect(await censusSheetPage.isDetailReadOnly()).toBe(true);
  
  // Verify that the general data section is visible
  await censusSheetPage.detailGeneralDataHeading.waitFor({ state: 'visible', timeout: 10000 });
  
  // Verify that PODs and homogeneous areas are displayed
  const podsCount = await censusSheetPage.getDetailPodsCount();
  const hasCount = await censusSheetPage.getDetailHomogeneousAreasCount();
  
  expect(podsCount).toBeGreaterThan(0);
  expect(hasCount).toBeGreaterThan(0);
};