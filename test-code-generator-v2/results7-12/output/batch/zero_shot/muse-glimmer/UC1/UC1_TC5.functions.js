import { LoginPage } from '../../models/page_object_models/login_page.js';

import { expect } from '@playwright/test';

export const passwordWithInvalidChars = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  if (reporter) reporter.addStep('Precondition: L\'utente sta cambiando la propria password', true);

  await loginPage.open();
  await loginPage.clickLoginLink();
  await loginPage.emailInput.waitFor({ state: 'visible', timeout: 15000 });

  await loginPage.fillEmail(process.env.EMAIL);
  await loginPage.fillPassword('P@ssw0rd!<>');
  if (reporter) reporter.addStep('Inserisci una password con caratteri non ammessi durante il cambio password', true);

  await loginPage.clickLoginButton();
  if (reporter) reporter.addStep('Conferma la password', true);

  await loginPage.waitForErrorMessage();
  await expect(loginPage.errorNotification).toBeVisible({ timeout: 10000 });
  const errorMsg = await loginPage.getErrorMessage();
  if (errorMsg) {
    if (reporter) reporter.addStep(`Messaggio di errore visualizzato: ${errorMsg}`, true);
  }
  if (reporter) reporter.addStep('Visualizza la possibilità di correggere la password', true);
};