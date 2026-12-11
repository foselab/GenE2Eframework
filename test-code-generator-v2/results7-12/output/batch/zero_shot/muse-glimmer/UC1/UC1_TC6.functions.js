import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const sqlInjectionUsername = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  if (reporter) reporter.addStep('Precondition: L\'utente non è autenticato', true);

  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });

  await loginPage.fillEmail("admin' --");
  await loginPage.fillPassword(process.env.PASSWORD);
  if (reporter) reporter.addStep('Inserisci una stringa di testo che simula un attacco di SQL injection nel campo username', true);

  await loginPage.clickLoginButton();
  if (reporter) reporter.addStep('Clicca il tasto "Login"', true);

  await loginPage.waitForErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  const errorMsg = await loginPage.getErrorMessage();
  if (errorMsg) {
    if (reporter) reporter.addStep(`Messaggio di errore generico visualizzato: ${errorMsg}`, true);
  }
  await expect(page).toHaveURL(/^(?!.*idp\.smartcityplatform).*/ , { timeout: 10000 });
  if (reporter) reporter.addStep('Verifica che il sistema non abbia subito danni', true);
};