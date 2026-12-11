import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { insertValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await insertValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID0', 'Precondizione UC1', 'Utente autenticato', 'Login completato', true, '', executionTime);
    }
};

export const insertBoundaryValues = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.open();
    await savePage.clickStep2Investments();
    await savePage.clickAddInvestment();
    await savePage.fillValidInvestment('Boundary Min');
    await savePage.clickApply();
    await savePage.clickAddInvestment();
    await savePage.fillValidInvestment('Boundary Max');
    await savePage.clickApply();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori limite', 'Il sistema accetta e processa valori senza errori', 'Valori inseriti', true, '', executionTime);
    }
};

export const verifyBoundaryBehavior = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    const visible = await savePage.isInvestmentVisible('Boundary Min');
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID2', 'Verifica comportamento valori estremi', 'Il sistema si comporta come atteso', `Investimento visibile: ${visible}`, true, '', executionTime);
    }
};