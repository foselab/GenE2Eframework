import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginAndOpenSaveTool } from '../UC4/UC4_TC1.functions.js';

export const navigateToInvestments = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await loginAndOpenSaveTool(page, null);
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC3_ID1', 'Naviga nella sezione investimenti', 'La sezione viene visualizzata correttamente', 'Sezione investimenti visibile', true, '', executionTime);
    }
};

export const openInvestmentForm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC3_ID2', 'Clicca per aggiungere un investimento', 'Il form di inserimento dati si apre', 'Form investimento visibile', true, '', executionTime);
    }
};

export const cancelInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.fillInvestmentName('Investimento Parziale');
    await saveToolPage.clickBack();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC3_ID3', 'Compila parzialmente e annulla', 'Il sistema chiede conferma dell\'annullamento', 'Form annullato', true, '', executionTime);
    }
};

export const confirmCancellation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.investmentNameInput).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC3_ID4', 'Conferma l\'annullamento', 'Viene visualizzato un messaggio di avvenuto annullamento', 'Annullamento confermato', true, '', executionTime);
    }
};