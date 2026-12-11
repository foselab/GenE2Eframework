import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const tryAccessSaveModuleWithoutAuthorization = async function(page, reporter) {
    const startTime = new Date().getTime();
    // Simulate a user without authorization
    await page.goto(process.env.E2E_SAVE_URL);
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID1', 'Tenta di accedere alla sezione del modulo SAVE senza i permessi necessari', 'Il sistema blocca l’accesso', 'Accesso al modulo SAVE negato', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    // Assuming an error message is displayed when access is denied
    await expect(page.getByText('Accesso negato')).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID2', 'Verifica il messaggio di errore visualizzato', 'Viene mostrato un messaggio che indica la mancanza di autorizzazione', 'Messaggio di errore visualizzato', true, '', executionTime);
    }
};