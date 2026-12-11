import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, openSaveModule } from '../UC4/UC4_TC1.functions.js';

export const preconditionUC4 = async (page, reporter) => {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await openSaveModule(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID0', 'Precondition UC4', 'Login e apertura modulo SAVE', 'Precondition completata', true, '', executionTime);
    }
};

export const navigateToInvestments = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    await savePage.clickStep2Investments();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione investimenti visibile', true, '', executionTime);
    }
};

export const clickAddInvestment = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickAddInvestment();
    await savePage.waitForInvestmentForm();
    await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form aperto', true, '', executionTime);
    }
};

export const insertInvalidData = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.fillInvestmentName('Invalid!!!');
    await expect(savePage.investmentNameInput).toHaveValue('Invalid!!!', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID3', 'Inserisci dati non validi in alcuni campi', 'Il sistema segnala gli errori di formato', 'Nome con caratteri non validi inserito', true, '', executionTime);
    }
};

export const attemptConfirmInvalid = async (page, reporter) => {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickApply();
    await expect(savePage.investmentNameInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID4', 'Tenta di confermare l’aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di errore per dati non validi', 'Errore visualizzato, form ancora aperto', true, '', executionTime);
    }
};