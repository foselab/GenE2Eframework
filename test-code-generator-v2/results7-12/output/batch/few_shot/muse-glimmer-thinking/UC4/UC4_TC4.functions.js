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
        reporter.addStep('UC4_TC4_ID0', 'Precondition UC1', 'Login eseguito', 'Precondition completata', true, '', executionTime);
    }
};

export const performCommonOperations = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.open();
    await savePage.clickStep2Investments();
    await savePage.clickAddInvestment();
    await savePage.fillValidInvestment('UsabilityTest');
    await savePage.clickApply();
    await savePage.clickBack();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID1', 'Esegui una serie di operazioni comuni all’interno del modulo SAVE', 'Le operazioni vengono eseguite senza difficoltà', 'Operazioni comuni completate', true, '', executionTime);
    }
};

export const evaluateUsability = async function(page, reporter) {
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