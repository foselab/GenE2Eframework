import { LoginPage } from '../../models/page_object_models/login_page.js';

export const performPasswordChangeWithInvalidChars = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Inserisci una password con caratteri non ammessi durante il cambio password');
  }
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword('invalid@password#');
  
  if (reporter) {
    reporter.addStep('Conferma la password');
  }
  await loginPage.clickLoginButton();
  
  if (reporter) {
    reporter.addStep('Visualizza il messaggio di errore relativo ai caratteri non ammessi');
  }
  await loginPage.waitForErrorMessage();
};