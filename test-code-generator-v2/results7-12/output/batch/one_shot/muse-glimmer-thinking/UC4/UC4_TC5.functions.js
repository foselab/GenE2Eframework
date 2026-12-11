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
        reporter.addStep('UC4_TC5_ID0', 'Precondition UC1', 'Login eseguito', 'Login completato', true, '', executionTime);
    }
};

export const insertBoundaryValues = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.open();
    await savePage.clickStep2Investments();
    await savePage.clickAddInvestment();
    await savePage.fillValidInvestment('A');
    await savePage.clickApply();
    await savePage.clickAddInvestment();
    await savePage.fillValidInvestment('A'.repeat(100));
    await savePage.clickApply();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori al limite (minimo e massimo) nei campi del modulo SAVE', 'Il sistema accetta e processa questi valori senza errori', 'Valori limite accettati', true, '', executionTime);
    }
};

export const verifyBoundaryBehavior = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID2', 'Verifica il comportamento del sistema con questi valori estremi', 'Il sistema si comporta come atteso anche con i valori di boundary', 'Comportamento corretto', true, '', executionTime);
    }
};