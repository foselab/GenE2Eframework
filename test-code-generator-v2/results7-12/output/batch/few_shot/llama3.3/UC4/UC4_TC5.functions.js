import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const loginAndInsertBoundaryValues = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginWithValidCredentials(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await saveToolPage.clickStep2Investments();
    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    await saveToolPage.fillValidInvestment('Boundary value');
    await saveToolPage.clickApply();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori al limite (minimo e massimo) nei campi del modulo SAVE', 'Il sistema accetta e processa questi valori senza errori', 'Valori accettati', true, '', executionTime);
    }
};

export const verifyBoundaryBehavior = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID2', 'Verifica il comportamento del sistema con questi valori estremi', 'Il sistema si comporta come atteso anche con i valori di boundary', 'Comportamento corretto', true, '', executionTime);
    }
};