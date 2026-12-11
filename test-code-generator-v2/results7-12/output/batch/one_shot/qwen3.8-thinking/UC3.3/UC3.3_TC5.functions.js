import { expect } from '@playwright/test';

import path from 'path';

import { CensusSheetPageUpload } from '../../models/page_object_models/census_sheet_page_upload.js';

import { loginToPlatform, selectCensusSheetMenu } from '../UC3/UC3_TC1.functions.js';

export const executePrecondition = async function (page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectCensusSheetMenu(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_PRE', 'Precondition UC3: Login e navigazione alle schede censimento', "L'utente è autenticato e sulla pagina schede censimento", 'Precondition completata con successo', true, '', executionTime);
    }
};

export const clickUploadButton = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadSchedaModalButton();
    await uploadPage.clickUploadSchedaModalButton();
    await uploadPage.waitForUploadModal();

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID1', 'Clicca sul tasto di caricamento delle schede censimento', 'La finestra di caricamento si apre correttamente', 'Modale di caricamento visibile', true, '', executionTime);
    }
};

export const selectLongNameFile = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    const longNamePath = path.resolve('test-data', 'SchedaCensimentoV2_Esempio1_con_un_nome_molto_lungo_per_testare_il_truncamento_del_nome_file_1234567890.xml');
    await uploadPage.setInputFiles(longNamePath);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID2', 'Seleziona un file con nome troppo lungo', 'Il sistema tronca il nome del file o segnala un errore', 'File con nome lungo selezionato', true, '', executionTime);
    }
};

export const proceedUpload = async function (page, reporter) {
    const startTime = new Date().getTime();
    const uploadPage = new CensusSheetPageUpload(page);

    await uploadPage.waitForUploadApplyButton();
    await uploadPage.clickUploadApplyButton();
    await uploadPage.waitForUploadSuccess();
    await expect(uploadPage.uploadSuccessMessage).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC3.3_TC5_ID3', "Procedi all'upload del file", 'Il file viene caricato con successo con un nome adatto', 'Messaggio di successo visibile', true, '', executionTime);
    }
};