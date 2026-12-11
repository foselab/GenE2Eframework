import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performInvalidLogin = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci credenziali errate nel form di login');
  }
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.fillEmail('invalid@example.com');
  await loginPage.fillPassword('wrongpassword');
  
  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"');
  }
  await loginPage.clickLoginButton();
  
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di errore relativo alle credenziali');
  }
  await loginPage.waitForErrorMessage();
};