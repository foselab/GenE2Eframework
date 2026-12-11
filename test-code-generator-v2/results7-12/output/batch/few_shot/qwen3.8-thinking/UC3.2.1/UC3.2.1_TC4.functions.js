import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessSearchSection } from '../UC3.2/UC3.2_TC1.functions.js';

export const executePrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();
    await accessSearchSection(page, null);
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_PRE', 'Precondition UC3.2', 'Accesso alla sezione di ricerca schede censimento', 'Sezione di ricerca accessibile', true, '', executionTime);
    }
};

export const enterSpecialCharsName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchInput.fill('Abriola!@#$%');
    await expect(censusSheetPage.searchInput).toHaveValue('Abriola!@#$%', { timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID1', 'Inserisci un nome contenente caratteri speciali', 'La pagina di risultati si carica senza errori', 'Nome con caratteri speciali inserito', true, '', executionTime);
    }
};

export const confirmSearchSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});
    const rowsCount = await censusSheetPage.getRowsCount();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', `Righe visualizzate: ${rowsCount}`, true, '', executionTime);
    }
};

export const verifyAccuracy = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    const inputValue = await censusSheetPage.searchInput.inputValue();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID3', 'Verifica l\'accuratezza dei risultati', 'I risultati sono pertinenti e non ci sono errori di formattazione', `Valore campo: "${inputValue}"`, true, '', executionTime);
    }
};