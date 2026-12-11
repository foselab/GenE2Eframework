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
        reporter.addStep('UC4_TC4_ID0', 'Accedi e apri il modulo SAVE', 'Modulo SAVE aperto', 'Modulo SAVE aperto', true, '', executionTime);
    }
};

export const performCommonOperations = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickStep2Investments();
    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillInvestmentName('Investimento Test');
    await saveToolPage.clickApply();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID1', 'Esegui una serie di operazioni comuni all’interno del modulo SAVE', 'Le operazioni vengono eseguite senza difficoltà', 'Operazioni completate', true, '', executionTime);
    }
};

export const verifyUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID2', 'Valuta la chiarezza e l’accessibilità delle funzionalità', 'Tutte le funzioni sono facilmente accessibili e comprensibili', 'Funzionalità accessibili', true, '', executionTime);
    }
};