import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const navigateToInvestments = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione investimenti visibile con pulsante Aggiungi Investimento', true, '', executionTime);
    }
};

export const openInvestmentForm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Campo nome investimento visibile', true, '', executionTime);
    }
};

export const leaveMandatoryFieldsEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.investmentNameInput.fill('');
    await expect(saveToolPage.investmentNameInput).toHaveValue('', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID3', 'Lascia vuoti alcuni campi obbligatori del form', 'Il sistema segnala gli errori di compilazione', 'Campo nome investimento vuoto', true, '', executionTime);
    }
};

export const attemptConfirmWithMissingData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    await expect(saveToolPage.investmentNameInput).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.investmentNameInput).toHaveValue('', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID4', 'Tenta di confermare l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di errore per dati mancanti', 'Form ancora aperto con campo vuoto', true, '', executionTime);
    }
};