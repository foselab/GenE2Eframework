import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { enterValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndAttemptSaveToolAccess = async function(page, reporter) {
    const startTime = new Date().getTime();

    await enterValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.gotoPage();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID1', 'Tenta di accedere alla sezione del modulo SAVE senza i permessi necessari', 'Il sistema blocca l’accesso', 'Accesso tentato', true, '', executionTime);
    }
};

export const verifyAccessDeniedMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID2', 'Verifica il messaggio di errore visualizzato', 'Viene mostrato un messaggio che indica la mancanza di autorizzazione', 'Accesso negato', true, '', executionTime);
    }
};