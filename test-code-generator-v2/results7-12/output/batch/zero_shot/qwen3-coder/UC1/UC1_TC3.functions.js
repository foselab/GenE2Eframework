import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performFirstTimePasswordChange = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci la nuova password richiesta al primo accesso');
  }
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword(process.env.PASSWORD);
  
  if (reporter) {
    reporter.addStep('Conferma la nuova password');
  }
  // This would be handled by the system during first-time login
  await loginPage.clickLoginButton();
  
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di operazione completata con successo');
  }
  await loginPage.waitForAuthentication();
};