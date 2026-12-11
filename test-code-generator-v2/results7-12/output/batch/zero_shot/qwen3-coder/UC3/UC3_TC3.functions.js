export const manuallyModifyUrlWithSpecialCharacters = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e autenticati');
  }
  
  await page.goto(process.env.E2E_LOGIN_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
  const loginPage = new LoginPage(page);
  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
  await loginPage.waitForAuthentication();
  
  if (reporter) {
    reporter.addStep('Modifica manualmente l’URL del menù laterale aggiungendo caratteri speciali');
  }
  // Navigate to census sheet with special characters in URL
  const specialUrl = `${process.env.E2E_CTS_URL}?param=1&special=chars%23%40%24`;
  await page.goto(specialUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
};