import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performValidLogin = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci le credenziali corrette nel form di login');
  }
  const loginPage = new LoginPage(page);
  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  
  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"');
  }
  await loginPage.waitForAuthentication();
  
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di operazione completata con successo');
  }
};

export const performLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  
  if (reporter) {
    reporter.addStep('Clicca sul proprio nome utente in alto a destra e seleziona il tasto "Logout"');
  }
  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();
  
  if (reporter) {
    reporter.addStep('Conferma l’intenzione di effettuare il logout');
  }
};