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

export const attemptLogoutWithExpiredSession = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di effettuare il logout');
  }
  await page.goto(process.env.E2E_SAVE_URL + '/logout');
  
  if (reporter) {
    reporter.addStep('Il sistema richiede nuovamente l’autenticazione');
  }
};