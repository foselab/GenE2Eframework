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

export const clickActionsButton = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Clicca sul tasto azioni di una scheda censimento');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
};

export const clickAzioneDownload = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona l\'operazione di download della scheda censimento');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioneDownload();
};