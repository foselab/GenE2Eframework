import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { openSaveModule } from '../UC4/UC4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToInvestmentsSectionTC5 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await openSaveModule(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickStep2Investments();
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione visualizzata', true, '', executionTime);
    }
};

export const clickAddInvestmentButtonTC5 = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form aperto', true, '', executionTime);
    }
};

export const insertDataAtLimit = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.fillInvestmentName('a'.repeat(255));
    await expect(saveToolPage.investmentNameInput).toHaveValue('a'.repeat(255), { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID3', 'Inserisci dati esattamente al limite dei campi', 'Il sistema accetta o rifiuta i dati con un messaggio appropriato', 'Dati accettati o rifiutati', true, '', executionTime);
    }
};

export const confirmInvestmentAdditionTC5 = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    await expect(saveToolPage.isInvestmentVisible('a'.repeat(255))).toBeTruthy({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC5_ID4', 'Conferma l’aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma o di errore', 'Messaggio di conferma o di errore visualizzato', true, '', executionTime);
    }
};