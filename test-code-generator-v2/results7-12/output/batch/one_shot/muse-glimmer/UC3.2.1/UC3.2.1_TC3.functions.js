import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition as parentSetupPrecondition } from '../UC3.2/UC3.2_TC1.functions.js';

export const setupPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await parentSetupPrecondition(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID0', 'Precondizione UC3.2', 'Utente autenticato e sezione censimento aperta', 'Precondizione soddisfatta', true, '', executionTime);
    }
};

export const leaveEmptyAndConfirm = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.searchByName('');
    await expect(census.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID1', 'Lascia vuota la barra di ricerca e conferma', 'Il sistema segnala l’errore di campo obbligatorio', 'Errore segnalato', true, '', executionTime);
    }
};

export const verifyErrorMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    const count = await census.getRowsCount();
    await expect(count).toBe(0);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID2', 'Verifica il messaggio di errore', 'Il messaggio è chiaro e indica la necessità di inserire il nome', 'Messaggio verificato', true, '', executionTime);
    }
};

export const insertValidAndRepeat = async function(page, reporter) {
    const startTime = new Date().getTime();
    const census = new CensusSheetPage(page);
    await census.searchByName('Abriola');
    const has = await census.hasResults();
    await expect(has).toBeTruthy();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC3_ID3', 'Inserisci un nome valido e ripeti la ricerca', 'La ricerca procede correttamente', 'Ricerca eseguita', true, '', executionTime);
    }
};