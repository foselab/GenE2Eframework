import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessSaveModule } from '../UC4/UC4_TC1.functions.js';

export const navigateToInvestmentsSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessSaveModule(page, null);
    const savePage = new SaveToolPage(page);
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Step 2 - Investimenti visibile', true, '', executionTime);
    }
};

export const clickAddInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickAddInvestment();
    await savePage.waitForInvestmentForm();
    await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form investimento visibile', true, '', executionTime);
    }
};

export const fillInvestmentForm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    const investmentName = 'Investimento Test';
    await savePage.fillValidInvestment(investmentName);
    await expect(savePage.investmentNameInput).toHaveValue(investmentName, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID3', 'Compila il form con tutti i parametri richiesti in modo corretto', 'Il form viene compilato senza errori', `Nome investimento compilato: ${investmentName}`, true, '', executionTime);
    }
};

export const confirmInvestmentAddition = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    const investmentName = 'Investimento Test';
    await savePage.clickApply();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const isVisible = await savePage.isInvestmentVisible(investmentName);
    await expect(isVisible).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID4', 'Conferma l’aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma', `Investimento visibile: ${investmentName}`, true, '', executionTime);
    }
};