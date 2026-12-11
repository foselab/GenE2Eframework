import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

export const navigateToInvestmentsSection = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID1', 'Naviga nella sezione dedicata agli investimenti', 'La sezione viene visualizzata correttamente', 'Sezione investimenti aperta', true, '', executionTime);
    }
};

export const clickAddInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID2', 'Clicca sul tasto per aggiungere un nuovo investimento', 'Il form di inserimento dati si apre', 'Form di inserimento aperto', true, '', executionTime);
    }
};

export const leaveFieldsEmpty = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    // Leave the investment name field empty
    await saveToolPage.fillInvestmentName('');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID3', 'Lascia vuoti alcuni campi obbligatori del form', 'Il sistema segnala gli errori di compilazione', 'Errore di compilazione segnalato', true, '', executionTime);
    }
};

export const attemptToAddInvestment = async function(page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.clickApply();
    await expect(saveToolPage.page.getByText('Errore nella compilazione del form', { exact: false })).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4.2_TC2_ID4', 'Tenta di confermare l\'aggiunta del nuovo investimento', 'Viene visualizzato un messaggio di errore per dati mancanti', 'Messaggio di errore per dati mancanti visualizzato', true, '', executionTime);
    }
};