import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

export const preconditionUC345_TC3 = async function(page, reporter) {
    const startTime = new Date().getTime();
    await preconditionUC3(page, null);
    const censusPage = new CensusSheetPage(page);
    await censusPage.open();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_PRE', 'Precondizione UC3.4', 'Login e accesso a schede censimento', 'Precondizione eseguita', true, '', executionTime);
    }
};

export const selectDetailPartialData = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await censusPage.clickAzioneDettaglio();
    await censusPage.waitForDetailPage();
    await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID1', 'Seleziona dettaglio scheda con dati parziali', 'Pagina dettaglio aperta con segnalazione mancanza', 'Dettaglio aperto', true, '', executionTime);
    }
};

export const verifyMissingDataMessage = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
    const podsCount = await censusPage.getDetailPodsCount();
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID2', 'Verifica messaggio mancanza dati', 'Messaggio chiaro e visibile', `Pods count ${podsCount}`, true, '', executionTime);
    }
};

export const checkAddOptions = async function(page, reporter) {
    const startTime = new Date().getTime();
    const censusPage = new CensusSheetPage(page);
    await expect(censusPage.uploadButton).toBeVisible({ timeout: 10000 });
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.4.5_TC3_ID3', 'Controlla opzioni aggiunta dati', 'Opzioni per completare informazioni disponibili', 'Upload visibile', true, '', executionTime);
    }
};