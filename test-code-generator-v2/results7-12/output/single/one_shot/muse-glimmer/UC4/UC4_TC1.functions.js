import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { insertCredentials, clickLogin, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const executePrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertCredentials(page, null);
    await clickLogin(page, null);
    await verifySuccessMessage(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID0', 'Precondizione UC1 - Login', 'Utente autenticato', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const openSaveModule = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.open();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID1', 'Accedi alla sezione relativa al modulo SAVE tramite il menù laterale di sinistra', 'La sezione del modulo SAVE viene visualizzata', 'Sezione SAVE visualizzata', true, '', executionTime);
    }
};

export const verifyInterfaceElements = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);

    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
    await expect(savePage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(savePage.backButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID2', 'Verifica la presenza di tutti gli elementi dell’interfaccia', 'Tutti gli elementi sono presenti e visibili', 'Elementi interfaccia visibili', true, '', executionTime);
    }
};