import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const navigateToCensusSheetSection = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione di visualizzazione delle schede censimento con molti dati');
  }
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  
  if (reporter) {
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente con paginazione');
  }
  await censusSheetPage.searchByName();
};

export const navigateThroughPages = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Naviga tra le pagine');
  }
  const censusSheetPage = new CensusSheetPage(page);
  
  // Verifica che la tabella sia visibile
  await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
  
  // Verifica che ci siano più pagine
  const pageCount = await page.locator('.pagination li').count();
  if (pageCount > 1) {
    // Clicca sulla seconda pagina se esiste
    await page.locator('.pagination li').nth(1).click();
    
    // Aspetta che la pagina venga caricata
    await page.waitForLoadState('networkidle');
    
    if (reporter) {
      reporter.addStep('Le pagine vengono caricate correttamente e mostrano i dati attesi');
    }
  } else {
    if (reporter) {
      reporter.addStep('Non ci sono altre pagine da navigare');
    }
  }
};