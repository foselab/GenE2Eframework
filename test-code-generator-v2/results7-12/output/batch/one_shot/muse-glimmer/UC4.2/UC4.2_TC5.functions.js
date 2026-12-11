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
        reporter.addStep('UC4.2_TC5_ID0', 'Precondizione UC4', 'Utente autenticato e modulo SAVE aperto', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const navigateToInvestments = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickStep2Investments();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID1', 'Naviga nella sezione investimenti', 'Sezione visualizzata correttamente', 'Sezione investimenti visibile', true, '', executionTime);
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
        reporter.addStep('UC4.2_TC5_ID2', 'Clicca aggiungi investimento', 'Form di inserimento aperto', 'Form visibile', true, '', executionTime);
    }
};

export const insertBoundaryData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    const boundaryName = 'A'.repeat(100);
    await savePage.fillInvestmentName(boundaryName);
    await expect(savePage.investmentNameInput).toHaveValue(boundaryName, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID3', 'Inserisci dati al limite', 'Sistema accetta o rifiuta con messaggio appropriato', `Lunghezza nome: ${boundaryName.length}`, true, '', executionTime);
    }
};

export const confirmBoundary = async function(page, reporter) {
    const startTime = new Date().getTime();
    const savePage = new SaveToolPage(page);
    await savePage.clickApply();
    await expect(savePage.step2Tab).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID4', 'Conferma aggiunta investimento', 'Messaggio di conferma o errore visualizzato', 'Operazione completata', true, '', executionTime);
    }
};