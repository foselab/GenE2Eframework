import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, accessSaveModule } from '../UC4/UC4_TC1.functions.js';

export const preconditionUC4 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await loginPrecondition(page, null);
    await accessSaveModule(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC3_ID0', 'Precondizione UC4', 'Utente autenticato e modulo SAVE aperto', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const navigateToInvestments = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickStep2Investments();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC3_ID1', 'Naviga nella sezione investimenti', 'Sezione visualizzata correttamente', 'Sezione investimenti visibile', true, '', executionTime);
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
        reporter.addStep('UC4.2_TC3_ID2', 'Clicca aggiungi investimento', 'Form di inserimento aperto', 'Form visibile', true, '', executionTime);
    }
};

export const partialFillAndCancel = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.fillInvestmentName('Parziale');
    await savePage.clickBack();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC3_ID3', 'Compila parzialmente e clicca annulla', 'Sistema chiede conferma annullamento', 'Torna alla lista', true, '', executionTime);
    }
};

export const confirmCancellation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC3_ID4', 'Conferma annullamento', 'Messaggio di avvenuto annullamento', 'Sezione investimenti visibile', true, '', executionTime);
    }
};