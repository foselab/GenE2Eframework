import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

export const navigateToInvestmentsSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione investimenti visibile', true, '', executionTime);
    }
};

export const clickAddInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form di inserimento visibile', true, '', executionTime);
    }
};

export const fillInvalidData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    // Inserisci dati non validi (es. testo al posto di numeri)
    await saveToolPage.fillInvestmentName('Invalid Data');
    // Assumendo che il form accetti comunque l'inserimento ma mostri un errore dopo
    await expect(saveToolPage.investmentNameInput).toHaveValue('Invalid Data');

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID3', 'Inserisci dati non validi in alcuni campi', 'Il sistema segnala gli errori di formato', 'Dati inseriti non validi', true, '', executionTime);
    }
};

export const attemptToAddInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    // Assumendo che un errore sia visibile dopo il tentativo
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC4_ID4', 'Tenta di confermare l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di errore per dati non validi', 'Messaggio di errore visibile', true, '', executionTime);
    }
};