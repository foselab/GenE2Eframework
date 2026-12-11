import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { openAndFillLoginForm, submitLoginForm, verifyAuthenticationSuccess } from '../UC1/UC1_TC1.functions.js';

export const performLogin = async function (page, reporter) {
    const startTime = new Date().getTime();

    await openAndFillLoginForm(page, null);
    await submitLoginForm(page, null);
    await verifyAuthenticationSuccess(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID0', 'Effettua il login', 'Autenticazione completata', 'Login eseguito con successo', true, '', executionTime);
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
        reporter.addStep('UC4_TC1_ID1', 'Accede alla sezione del modulo SAVE tramite il menù laterale', 'La sezione del modulo SAVE viene visualizzata', 'Sezione SAVE visualizzata - Step 2 Investimenti presente', true, '', executionTime);
    }
};

export const verifySaveInterfaceElements = async function (page, reporter) {
    const startTime = new Date().getTime();
    const saveToolPage = new SaveToolPage(page);

    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.applyButton).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.backButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID2', 'Verifica la presenza di tutti gli elementi dell\'interfaccia', 'Tutti gli elementi sono presenti e visibili', 'Tutti gli elementi dell\'interfaccia SAVE sono visibili', true, '', executionTime);
    }
};