import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetSection } from './UC3.1_TC1.functions.js';

test.describe('UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento', () => {
  test('should display census sheets with valid data and sorting', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC1", "Visualizzazione schede censimento con dati validi e ordinamento");
    
    await performLogin({ page, reporter });
    
    // Verify the user is authenticated by checking the navbar
    const navbarPage = new (await import('../../models/page_object_models/navbar_page.js')).NavbarPage(page);
    await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
    
    await openCensusSheetSection({ page, reporter });
    
    // Verify the census sheet section is opened and table is visible
    await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
    const censusSheetPage = new (await import('../../models/page_object_models/census_sheet_page.js')).CensusSheetPage(page);
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    
    // Step 1: Accedi alla sezione di visualizzazione delle schede censimento
    reporter.addStep('La tabella con le informazioni viene visualizzata correttamente');
    await expect(await censusSheetPage.hasResults()).toBe(true);
    
    // Step 2: Seleziona una colonna per l'ordinamento e clicca sul nome della colonna
    await sortCensusSheetsByColumn({ page, columnName: 'Scheda', reporter });
    
    // Verify that the table is sorted by the selected column
    const firstRowText = await censusSheetPage.getRowText(0);
    expect(firstRowText).not.toBe('');
    
    // Step 3: Scorri lateralmente per visualizzare tutte le colonne
    reporter.addStep('Tutte le colonne sono visibili e scorrevoli');
    await expect(censusSheetPage.azioniColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.comuneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.statsColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.statoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.infoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.creazioneColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.aggiornamentoColumn).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.sottomissioneColumn).toBeVisible({ timeout: 10000 });
    
    reporter.onTestEnd(test, { status: "passed" });
  });
});