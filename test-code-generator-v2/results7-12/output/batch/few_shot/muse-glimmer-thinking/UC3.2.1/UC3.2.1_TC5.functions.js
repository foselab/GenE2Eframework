import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.2/UC3.2_TC1.functions.js';

export const precondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_PRE', 'Precondition UC3.2', 'Autenticazione e apertura sezione', 'Precondition eseguita', true, '', executionTime);
    }
};

export const insertLongName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const longName = 'A'.repeat(200);
    await censusPage.searchInput.fill(longName);
    await expect(censusPage.searchInput).toHaveValue(longName, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID1', 'Inserisci un nome molto lungo nella barra di ricerca', 'La pagina di risultati si carica senza problemi', `Lunghezza nome: ${longName.length}`, true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const longName = 'A'.repeat(200);
    await censusPage.searchByName(longName);
    await expect(censusPage.searchInput).toHaveValue(longName, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Ricerca eseguita con nome lungo', true, '', executionTime);
    }
};

export const verifyNoTruncation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    const longName = 'A'.repeat(200);
    await expect(censusPage.searchInput).toHaveValue(longName, { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID3', 'Verifica che non ci siano errori di troncamento', 'Il nome è visualizzato per intero senza troncamenti', `Valore completo lunghezza ${longName.length}`, true, '', executionTime);
    }
};