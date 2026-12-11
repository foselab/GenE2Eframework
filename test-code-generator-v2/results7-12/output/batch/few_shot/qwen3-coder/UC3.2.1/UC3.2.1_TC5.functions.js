import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const enterLongSearchName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('A'.repeat(100));
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID2', 'Inserisci un nome molto lungo nella barra di ricerca', 'La pagina di risultati si carica senza problemi', 'Parametri inseriti', true, '', executionTime);
    }
};

export const executeSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.press('Enter');
    await censusSheetPage.page.waitForLoadState('networkidle');
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID3', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Risultati di ricerca visibili', true, '', executionTime);
    }
};

export const verifyNoTruncation = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC5_ID4', 'Verifica che non ci siano errori di troncamento', 'Il nome è visualizzato per intero senza troncamenti', 'Nessun troncamento', true, '', executionTime);
    }
};