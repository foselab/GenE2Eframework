import { expect } from '@playwright/test';

import { fillCredentials, clickLoginButton, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const loginToPlatform = async function(page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID1', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Autenticazione completata', true, '', executionTime);
    }
};

export const accessCensusSheet = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await censusSheetPage.open();
    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID2', 'Accedi alla sezione delle schede censimento', 'La sezione si apre correttamente', 'Sezione schede censimento visualizzata', true, '', executionTime);
    }
};

export const verifyAllElements = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusSheetPage = new CensusSheetPage(page);

    await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
    await expect(censusSheetPage.actionDropdown).toBeVisible({ timeout: 10000 });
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

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3_TC4_ID3', 'Verifica la presenza di tutti gli elementi previsti', 'Tutti gli elementi sono presenti e funzionano come previsto', 'Tabella, filtri, pulsanti e colonne tutti visibili', true, '', executionTime);
    }
};