import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { fillCredentials, clickLoginButton, confirmAuthentication } from '../UC1/UC1_TC1.functions.js';

export const login = async function (page, reporter) {
    const startTime = new Date().getTime();

    await fillCredentials(page, null);
    await clickLoginButton(page, null);
    await confirmAuthentication(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID0', 'Accedi al sistema', 'Autenticazione completata', 'Login eseguito con successo', true, '', executionTime);
    }
};

export const openSaveModule = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await saveToolPage.open();
  // modified here
  await saveToolPage.clickStep2Investments();
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID1', 'Accedi alla sezione del modulo SAVE', 'La sezione del modulo SAVE viene visualizzata', 'Tab Step 2 - Investimenti visibile', true, '', executionTime);
    }
};

export const verifyInterfaceElements = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID2', 'Verifica la presenza di tutti gli elementi dell\'interfaccia', 'Tutti gli elementi sono presenti e visibili', 'Bottoni Aggiungi Investimento, Applica e Torna visibili', true, '', executionTime);
    }
};