import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const performLoginAndOpenUserMenu = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi al portale e clicca sul proprio nome utente in alto a destra');
  }
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  
  if (reporter) {
    reporter.addStep('Il menù appare correttamente');
  }
};

export const selectAndReSelectLanguage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona una lingua, poi selezionala nuovamente dopo il ricaricamento della pagina');
  }
  const navbarPage = new NavbarPage(page);
  
  // Select Italian first time
  await navbarPage.selectItalianLanguage();
  await page.waitForLoadState('networkidle');
  
  // Re-select Italian after reload
  await navbarPage.selectItalianLanguage();
  await page.waitForLoadState('networkidle');
  
  if (reporter) {
    reporter.addStep('La selezione viene accettata e il portale si aggiorna di conseguenza');
  }
};

export const verifyLanguagePersistence = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che il portale rimanga nella lingua selezionata anche dopo più cambi');
  }
  const navbarPage = new NavbarPage(page);
  
  // Verify Italian is still selected
  await page.waitForLoadState('networkidle');
  const isItalianActive = await navbarPage.isItalianActive();
  if (!isItalianActive) {
    throw new Error('La lingua italiana non è stata mantenuta dopo il cambio ripetuto');
  }
  
  if (reporter) {
    reporter.addStep('Il portale mantiene la lingua selezionata');
  }
};