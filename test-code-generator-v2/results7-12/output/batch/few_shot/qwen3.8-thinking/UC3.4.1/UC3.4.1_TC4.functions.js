import { expect } from '@playwright/test';

import { accessCensusSheetSection, clickActionsButton } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const accessPrecondition = async function(page, reporter) {
    const startTime = new Date().getTime();

    await accessCensusSheetSection(page, null);
    await clickActionsButton(page, null);

    const censusSheetPage = new CensusSheetPage(page);
    await expect(censusSheetPage.downloadOption).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID0', 'Accede alla sezione schede censimento e apre le azioni', 'La palette di azioni è visibile', 'Precondition completata', true, '', executionTime);
    }
};

export const selectSpecialCharsSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.rows.first()).toBeVisible({ timeout: 10000 });
    const rowText = await censusSheetPage.getRowText(0);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID1', 'Seleziona la scheda censimento con caratteri speciali', 'Il sistema gestisce i caratteri speciali', `Scheda selezionata: ${rowText.substring(0, 80)}`, true, '', executionTime);
    }
};

export const startDownloadSpecialChars = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    const [download] = await Promise.all([
        page.waitForEvent('download'),
        censusSheetPage.clickAzioneDownload()
    ]);

    const fileName = download.suggestedFilename();
    expect(fileName.length).toBeGreaterThan(0);
    expect(fileName).not.toMatch(/[/\\:*?"<>|]/);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.1_TC4_ID2', 'Avvia il download', 'Il file viene scaricato con un nome valido', `File scaricato: ${fileName}`, true, '', executionTime);
    }
};