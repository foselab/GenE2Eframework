import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performLoginWithEmptyUsername = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Lascia vuoto il campo username e inserisci una password');
  }
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.fillPassword('validpassword123');
  
  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"');
  }
  await loginPage.clickLoginButton();
  
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di errore relativo al campo vuoto');
  }
  await loginPage.waitForErrorMessage();
};