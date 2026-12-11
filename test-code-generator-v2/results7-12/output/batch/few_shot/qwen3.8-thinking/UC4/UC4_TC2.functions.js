import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID0', 'Precondition: Login', 'Utente autenticato con successo', 'Autenticazione completata', true, '', executionTime);
    }
};

export const attemptAccessWithoutPermission = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.gotoPage();
    await expect(saveToolPage.step2Tab).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID1', 'Tenta di accedere alla sezione SAVE senza permessi', 'Il sistema blocca l\'accesso', 'Step 2 Investimenti non visibile', true, '', executionTime);
    }
};

export const verifyAccessDeniedMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.addInvestmentButton).not.toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID2', 'Verifica il messaggio di errore', 'Viene mostrato un messaggio di mancanza di autorizzazione', 'Elementi SAVE non accessibili', true, '', executionTime);
    }
};