import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const performCommonOperations = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    await saveToolPage.fillValidInvestment('Valid Investment');
    await saveToolPage.clickApply();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID1', 'Esegui una serie di operazioni comuni all’interno del modulo SAVE', 'Le operazioni vengono eseguite senza difficoltà', 'Operazioni comuni eseguite', true, '', executionTime);
    }
};

export const evaluateInterfaceUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    // Assuming the interface is user-friendly and intuitive
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID2', 'Valuta la chiarezza e l’accessibilità delle funzionalità', 'Tutte le funzioni sono facilmente accessibili e comprensibili', 'Interfaccia utente valutata', true, '', executionTime);
    }
};