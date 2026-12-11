import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheetSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e autenticati correttamente');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento');
  }
  await page.waitForURL(/censustechsheet/, { timeout: 20000 });
};

export const clickDetailAction = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l\'operazione di dettaglio su una scheda esistente');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDettaglio();
};

export const verifyDetailPageOpened = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre correttamente');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.waitForDetailPage();
};

export const verifyGeneralDataAndHierarchy = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica la presenza dei dati generali dell\'area e della gerarchia dei POD e Aree Omogenee');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verify general data section is visible
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  
  // Verify POD tree is visible
  await expect(censusSheetPage.detailPodTree).toBeVisible({ timeout: 10000 });
  
  // Verify homogeneous areas tree is visible
  await expect(censusSheetPage.detailHomogeneousAreaTree).toBeVisible({ timeout: 10000 });
};

export const verifyHierarchyNavigation = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Prova a navigare nella gerarchia dei POD e Aree Omogenee');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verify we can click on first pod
  await censusSheetPage.clickFirstPod();
  
  // Verify the page state is still consistent after navigation
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};