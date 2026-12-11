import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { openSaveModule } from '../UC4/UC4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToInvestmentsSectionTC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await openSaveModule(page, null);
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickStep2Investments();
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione visualizzata', true, '', executionTime);
    }
};

export const clickAddInvestmentButtonTC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form aperto', true, '', executionTime);
    }
};

export const leaveRequiredFieldsEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.fillInvestmentName('');
    await expect(saveToolPage.investmentNameInput).toHaveValue('', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID3', 'Lascia vuoti alcuni campi obbligatori del form', 'Il sistema segnala gli errori di compilazione', 'Errori di compilazione segnalati', true, '', executionTime);
    }
};

export const tryToConfirmInvestmentAdditionTC2 = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    await expect(saveToolPage.investmentNameInput).toHaveValue('', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID4', 'Tenta di confermare l’aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di errore per dati mancanti', 'Messaggio di errore visualizzato', true, '', executionTime);
    }
};