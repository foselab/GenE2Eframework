import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { loginPrecondition, openSaveModule } from '../UC4/UC4_TC1.functions.js';

export const preconditionUC4 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openSaveModule(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID0', 'Precondition UC4', 'Login e apertura modulo SAVE', 'Precondition completata', true, '', executionTime);
    }
};

export const navigateToInvestments = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickStep2Investments();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione investimenti visibile', true, '', executionTime);
    }
};

export const openAddInvestmentForm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickAddInvestment();
    await savePage.waitForInvestmentForm();
    await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form aperto', true, '', executionTime);
    }
};

export const fillFormValid = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    const name = 'Investimento Valido';
    await savePage.fillValidInvestment(name);
    await expect(savePage.investmentNameInput).toHaveValue(name, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID3', 'Compila il form con tutti i parametri richiesti in modo corretto', 'Il form viene compilato senza errori', 'Form compilato', true, '', executionTime);
    }
};

export const confirmAddInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickApply();
    await expect(savePage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID4', 'Conferma l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma', 'Investimento aggiunto', true, '', executionTime);
    }
};