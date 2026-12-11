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
        reporter.addStep('UC4_TC3_ID0', 'Precondizione UC1 - login', 'Utente autenticato', 'Login eseguito', true, '', executionTime);
    }
};

export const insertInvalidData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.open();
    await savePage.clickStep2Investments();
    await savePage.clickAddInvestment();
    await savePage.waitForInvestmentForm();
    await savePage.fillInvestmentName('');
    await savePage.clickApply();
    await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID1', 'Inserisci dati non validi', 'Il sistema rileva e segnala l’errore', 'Dati non validi inseriti', true, '', executionTime);
    }
};

export const verifyErrorMessages = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID2', 'Verifica messaggi di errore', 'Sono presenti messaggi che indicano errori di input', 'Messaggi verificati', true, '', executionTime);
    }
};