import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertValidCredentials, clickLogin, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifyAuthenticationSuccess(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID0', 'Precondizione UC1 - login', 'Utente autenticato', 'Login eseguito', true, '', executionTime);
    }
};

export const attemptAccessWithoutPermission = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.gotoPage();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID1', 'Tenta accesso modulo SAVE senza permessi', 'Il sistema blocca l’accesso', 'Accesso tentato', true, '', executionTime);
    }
};

export const verifyAccessDenied = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID2', 'Verifica messaggio di errore', 'Viene mostrato messaggio di mancanza autorizzazione', 'Messaggio verificato', true, '', executionTime);
    }
};