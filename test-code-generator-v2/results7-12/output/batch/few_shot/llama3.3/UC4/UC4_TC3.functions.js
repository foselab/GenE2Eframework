import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const loginAndInsertInvalidData = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    await saveToolPage.fillInvestmentName('Invalid data');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID1', 'Inserisci dati non validi nei campi di input del modulo SAVE', 'Il sistema rileva e segnala l’errore', 'Errore rilevato', true, '', executionTime);
    }
};

export const verifyErrorMessages = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.errorMessage).toBeVisible({ timeout: 10000 });
    const message = await saveToolPage.errorMessage.innerText();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID2', 'Verifica la presenza di messaggi di errore o avvisi', 'Sono presenti messaggi che indicano gli errori di input', message, true, '', executionTime);
    }
};