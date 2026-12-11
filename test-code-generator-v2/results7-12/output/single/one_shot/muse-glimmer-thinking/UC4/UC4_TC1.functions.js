import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const accessSaveModule = async function(page, reporter) {
    const startTime = new Date().getTime();

    await insertCredentials(page, null);
    await clickLogin(page, null);
    await verifySuccessMessage(page, null);

    const savePage = new SaveToolPage(page);
    await savePage.open();
    await savePage.clickStep2Investments();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID1', 'Accedi alla sezione relativa al modulo SAVE tramite il menù laterale di sinistra', 'La sezione del modulo SAVE viene visualizzata', 'Step 2 tab visibile dopo apertura modulo SAVE', true, '', executionTime);
    }
};

export const verifyInterfaceElements = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);

    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(savePage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(savePage.backButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID2', 'Verifica la presenza di tutti gli elementi dell’interfaccia', 'Tutti gli elementi sono presenti e visibili', 'Step2 tab, Aggiungi Investimento, Applica e Torna visibili', true, '', executionTime);
    }
};