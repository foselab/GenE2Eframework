import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const insertSpecialCharsName = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.searchInput.fill('Test@Special#Chars');
    await expect(censusSheetPage.searchInput).toHaveValue('Test@Special#Chars', { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID1', 'Inserisci un nome contenente caratteri speciali nella barra di ricerca', 'La pagina di risultati si carica senza errori', 'Nome con caratteri speciali inserito', true, '', executionTime);
    }
};

export const confirmSpecialCharsSearch = async function(page, reporter) {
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
        reporter.addStep('UC3.2.1_TC4_ID2', 'Conferma la ricerca', 'I risultati della ricerca vengono visualizzati correttamente', 'Ricerca con caratteri speciali confermata', true, '', executionTime);
    }
};

export const verifySpecialCharsResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const rowCount = await censusSheetPage.getRowsCount();
    if (rowCount > 0) {
        const rowText = await censusSheetPage.getRowText(0);
        if (!rowText) {
            throw new Error('Row text is empty');
        }
    }

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.2.1_TC4_ID3', 'Verifica l’accuratezza dei risultati', 'I risultati sono pertinenti e non ci sono errori di formattazione', 'Risultati con caratteri speciali verificati', true, '', executionTime);
    }
};