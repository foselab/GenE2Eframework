import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const loginWithInvalidCredentials = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  if (reporter) reporter.addStep('Precondition: L\'utente non è autenticato', true);

  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });

  await loginPage.fillEmail('invalid@example.com');
  await loginPage.fillPassword('wrongpassword');
  if (reporter) reporter.addStep('Inserisci credenziali errate nel form di login', true);

  await loginPage.clickLoginButton();
  if (reporter) reporter.addStep('Clicca il tasto "Login"', true);

  await loginPage.waitForErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  const errorMsg = await loginPage.getErrorMessage();
  if (errorMsg) {
    if (reporter) reporter.addStep(`Messaggio di errore visualizzato: ${errorMsg}`, true);
  }
  if (reporter) reporter.addStep('Visualizza la possibilità di riprovare l\'accesso', true);
};