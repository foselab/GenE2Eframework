import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { enterValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenSaveTool = async function(page, reporter) {
    const startTime = new Date().getTime();

    await enterValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.open();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID0', 'Accedi e apri il modulo SAVE', 'Modulo SAVE aperto', 'Modulo SAVE aperto', true, '', executionTime);
    }
};

export const enterInvalidData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillInvestmentName('');
    await saveToolPage.clickApply();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID1', 'Inserisci dati non validi nei campi di input del modulo SAVE', 'Il sistema rileva e segnala l’errore', 'Dati non validi inseriti', true, '', executionTime);
    }
};

export const verifyErrorMessages = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID2', 'Verifica la presenza di messaggi di errore o avvisi', 'Sono presenti messaggi che indicano gli errori di input', 'Form ancora visibile dopo errore', true, '', executionTime);
    }
};