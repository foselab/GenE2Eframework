import { expect } from '@playwright/test';

export const performValidLogin = async function(page, reporter) {
    const startTime = new Date().getTime();
    const loginPage = new LoginPage(page);

    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID1', 'Accedi alla piattaforma e autenticati', 'La dashboard principale viene visualizzata', 'Dashboard visibile', true, '', executionTime);
    }
};

export const modifyUrlWithSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Navigate to the CTS page with special characters in URL
    await page.goto(process.env.E2E_CTS_URL + '?test=123&special=%20%21%40%23');
    
    // Check that we are on the correct page and can see elements
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC3_ID2', 'Modifica manualmente l\'URL del menù laterale aggiungendo caratteri speciali', 'Il sistema gestisce correttamente i caratteri speciali e apre la sezione', 'Sezione aperta con caratteri speciali', true, '', executionTime);
    }
};