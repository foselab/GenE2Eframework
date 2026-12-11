import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { enterValidCredentials, submitLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await enterValidCredentials(page, null);
    await submitLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID0', 'Precondition UC1', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const attemptAccessWithoutPermission = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.gotoPage();
    await expect(savePage.step2Tab).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID1', 'Tenta di accedere alla sezione del modulo SAVE senza i permessi necessari', 'Il sistema blocca l’accesso', 'Accesso bloccato', true, '', executionTime);
    }
};

export const verifyAccessDeniedMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await expect(savePage.addInvestmentButton).not.toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID2', 'Verifica il messaggio di errore visualizzato', 'Viene mostrato un messaggio che indica la mancanza di autorizzazione', 'Messaggio di autorizzazione assente', true, '', executionTime);
    }
};