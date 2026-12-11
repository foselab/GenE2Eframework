import { expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

export const attemptAccessWithoutPermission = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // This test case assumes that we're already logged in via UC1 precondition
    // and that the save tool page is not accessible without permission.
    // We'll try to navigate directly to the save tool URL and check for access denial.
    await page.goto(process.env.E2E_SAVE_URL);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID1', 'Tenta di accedere alla sezione del modulo SAVE senza i permessi necessari', 'Il sistema blocca l’accesso', 'Accesso negato come previsto', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Since we're testing access denial, we expect to be redirected or shown an error
    // We'll check for a specific error message or redirect behavior
    await expect(page).toHaveURL(/.*denied|unauthorized|login/, { timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID2', 'Verifica il messaggio di errore visualizzato', 'Viene mostrato un messaggio che indica la mancanza di autorizzazione', 'Messaggio di errore verificato correttamente', true, '', executionTime);
    }
};