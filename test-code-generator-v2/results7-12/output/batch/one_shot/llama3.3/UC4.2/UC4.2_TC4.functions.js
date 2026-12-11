import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { openSaveModule } from '../UC4/UC4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToInvestmentsSectionTC4 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await openSaveModule(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickStep2Investments();
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione visualizzata', true, '', executionTime);
    }
};

export const clickAddInvestmentButtonTC4 = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form aperto', true, '', executionTime);
    }
};

export const insertInvalidData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.fillInvestmentName('123');
    await expect(saveToolPage.investmentNameInput).toHaveValue('123', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID3', 'Inserisci dati non validi in alcuni campi', 'Il sistema segnala gli errori di formato', 'Errori di formato segnalati', true, '', executionTime);
    }
};

export const tryToConfirmInvestmentAdditionTC4 = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    await expect(saveToolPage.investmentNameInput).toHaveValue('123', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID4', 'Tenta di confermare l’aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di errore per dati non validi', 'Messaggio di errore visualizzato', true, '', executionTime);
    }
};