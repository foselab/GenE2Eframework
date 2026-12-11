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
        reporter.addStep('UC4_TC4_ID0', 'Precondition UC1', 'Login eseguito', 'Login completato', true, '', executionTime);
    }
};

export const performCommonOperations = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.open();
    await savePage.clickStep2Investments();
    await savePage.clickAddInvestment();
    await savePage.fillValidInvestment('Test Investment');
    await savePage.clickApply();
    await savePage.clickBack();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID1', 'Esegui una serie di operazioni comuni all’interno del modulo SAVE', 'Le operazioni vengono eseguite senza difficoltà', 'Operazioni eseguite', true, '', executionTime);
    }
};

export const evaluateClarity = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(savePage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(savePage.backButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID2', 'Valuta la chiarezza e l’accessibilità delle funzionalità', 'Tutte le funzioni sono facilmente accessibili e comprensibili', 'Funzioni accessibili', true, '', executionTime);
    }
};