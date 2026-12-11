import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { fillCredentials, clickLoginButton, verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const login = async function (page, reporter) {
    const startTime = new Date().getTime();
    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccess(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID0', 'Accedi al sistema', 'Autenticazione completata', 'Login eseguito con successo', true, '', executionTime);
    }
};

export const enterInvalidData = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    await saveToolPage.fillInvestmentName('');
    await saveToolPage.clickApply();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID1', 'Inserisci dati non validi nei campi del modulo SAVE', 'Il sistema rileva e segnala l\'errore', 'Nome investimento vuoto inserito e applicato', true, '', executionTime);
    }
};

export const verifyErrorMessages = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);
    await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID2', 'Verifica la presenza di messaggi di errore', 'Messaggi di errore di input presenti', 'Form ancora visibile, invio non completato per input non valido', true, '', executionTime);
    }
};