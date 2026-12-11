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
        reporter.addStep('UC4_TC5_ID0', 'Accedi e apri il modulo SAVE', 'Modulo SAVE aperto', 'Modulo SAVE aperto', true, '', executionTime);
    }
};

export const enterBoundaryValues = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.fillInvestmentName('a'.repeat(255));
    await saveToolPage.clickApply();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori al limite (minimo e massimo) nei campi del modulo SAVE', 'Il sistema accetta e processa questi valori senza errori', 'Valori limite inseriti', true, '', executionTime);
    }
};

export const verifyBoundaryBehavior = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID2', 'Verifica il comportamento del sistema con questi valori estremi', 'Il sistema si comporta come atteso anche con i valori di boundary', 'Comportamento atteso', true, '', executionTime);
    }
};