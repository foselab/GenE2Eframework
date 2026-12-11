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

export const selectItalianLanguage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Seleziona la lingua italiana dal menù a tendina');
  }
  const navbarPage = new NavbarPage(page);
  await navbarPage.selectItalianLanguage();
  
  if (reporter) {
    reporter.addStep('La selezione viene accettata');
  }
};

export const verifyItalianLanguage = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Verifica che dopo il ricaricamento della pagina, il portale sia visualizzato in italiano');
  }
  const navbarPage = new NavbarPage(page);
  await page.waitForLoadState('networkidle');
  
  const isItalianActive = await navbarPage.isItalianActive();
  if (!isItalianActive) {
    throw new Error('La lingua italiana non è stata selezionata correttamente');
  }
  
  if (reporter) {
    reporter.addStep('Il portale è completamente tradotto in italiano');
  }
};