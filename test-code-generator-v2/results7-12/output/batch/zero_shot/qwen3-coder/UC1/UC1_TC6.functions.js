import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performSQLInjectionAttempt = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username');
  }
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.fillEmail("admin' OR '1'='1");
  await loginPage.fillPassword('password123');
  
  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"');
  }
  await loginPage.clickLoginButton();
  
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di errore generico senza esporre informazioni sensibili');
  }
  await loginPage.waitForErrorMessage();
};