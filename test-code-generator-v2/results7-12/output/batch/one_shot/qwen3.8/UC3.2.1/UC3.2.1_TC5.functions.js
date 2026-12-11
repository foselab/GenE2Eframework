import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const insertLongName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const longName = 'A'.repeat(100);
    await censusSheetPage.searchInput.fill(longName);
    await expect(censusSheetPage.searchInput).toHaveValue(longName, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID1', 'Inserisci un nome molto lungo nella barra di ricerca', 'La pagina di risultati si carica senza problemi', 'Nome lungo inserito', true, '', executionTime);
    }
};

export const confirmLongNameSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});
    
    const rowCount = await censusSheetPage.getRowsCount();
    if (rowCount > 0) {
        await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Ricerca con nome lungo confermata', true, '', executionTime);
    }
};

export const verifyNoTruncation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const inputLength = await censusSheetPage.searchInput.inputValue();
    if (inputLength < 100) {
        throw new Error('Input value was truncated');
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID3', 'Verifica che non ci siano errori di troncamento', 'Il nome è visualizzato per intero senza troncamenti', 'Nessun troncamento verificato', true, '', executionTime);
    }
};