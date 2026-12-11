import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const performLogout = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Clicca sul proprio nome utente in alto a destra e seleziona il tasto "Logout"');
  }
  
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickUserIcon();
  await navbarPage.openLanguageMenu();
  
  if (reporter) {
    reporter.addStep('Conferma l\'intenzione di effettuare il logout');
  }
  
  await navbarPage.clickLogout();
};