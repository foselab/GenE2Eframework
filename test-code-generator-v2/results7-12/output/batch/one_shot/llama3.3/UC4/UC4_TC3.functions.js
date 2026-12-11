import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const insertInvalidData = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    // Insert invalid data
    await saveToolPage.fillInvestmentName('Invalid Name');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID1', 'Inserisci dati non validi nei campi di input del modulo SAVE', 'Il sistema rileva e segnala l’errore', 'Dati non validi inseriti', true, '', executionTime);
    }
};

export const verifyErrorMessages = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    // Assuming error messages are displayed for invalid data
    await expect(page.getByText('Errore nel campo Nome')).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC3_ID2', 'Verifica la presenza di messaggi di errore o avvisi', 'Sono presenti messaggi che indicano gli errori di input', 'Messaggi di errore visualizzati', true, '', executionTime);
    }
};