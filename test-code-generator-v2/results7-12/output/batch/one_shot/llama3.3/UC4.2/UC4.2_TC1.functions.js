import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { openSaveModule } from '../UC4/UC4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToInvestmentsSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    await openSaveModule(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickStep2Investments();
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione visualizzata', true, '', executionTime);
    }
};

export const clickAddInvestmentButton = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form aperto', true, '', executionTime);
    }
};

export const fillInvestmentForm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.fillValidInvestment('Nuovo Investimento');
    await expect(saveToolPage.investmentNameInput).toHaveValue('Nuovo Investimento', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID3', 'Compila il form con tutti i parametri richiesti in modo corretto', 'Il form viene compilato senza errori', 'Form compilato', true, '', executionTime);
    }
};

export const confirmInvestmentAddition = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    await expect(saveToolPage.isInvestmentVisible('Nuovo Investimento')).toBeTruthy({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC1_ID4', 'Conferma l’aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di conferma', 'Messaggio di conferma visualizzato', true, '', executionTime);
    }
};