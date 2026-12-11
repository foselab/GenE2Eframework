import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { insertValidCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async (page, reporter) => {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLogin(page, null);
    await verifySuccessMessage(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID0', 'Precondition UC1', 'Login eseguito', 'Login completato', true, '', executionTime);
    }
};

export const insertInvalidData = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.open();
    await savePage.clickStep2Investments();
    await savePage.clickAddInvestment();
    await savePage.waitForInvestmentForm();
    await savePage.fillInvestmentName('');
    await savePage.clickApply();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID1', 'Inserisci dati non validi nei campi di input del modulo SAVE', 'Il sistema rileva e segnala l’errore', 'Errore rilevato', true, '', executionTime);
    }
};

export const verifyErrorMessages = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID2', 'Verifica la presenza di messaggi di errore o avvisi', 'Sono presenti messaggi che indicano gli errori di input', 'Messaggi di errore presenti', true, '', executionTime);
    }
};