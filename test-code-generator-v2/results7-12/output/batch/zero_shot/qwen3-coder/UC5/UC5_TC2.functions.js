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

export const selectEnglishLanguage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona la lingua inglese dal menù a tendina');
  }
  const navbarPage = new NavbarPage(page);
  await navbarPage.selectEnglishLanguage();
  
  if (reporter) {
    reporter.addStep('La selezione viene accettata');
  }
};

export const verifyEnglishLanguage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che dopo il ricaricamento della pagina, il portale sia visualizzato in inglese');
  }
  const navbarPage = new NavbarPage(page);
  await page.waitForLoadState('networkidle');
  
  const isEnglishActive = await navbarPage.isEnglishLanguageSelected();
  if (!isEnglishActive) {
    throw new Error('La lingua inglese non è stata selezionata correttamente');
  }
  
  if (reporter) {
    reporter.addStep('Il portale è completamente tradotto in inglese');
  }
};