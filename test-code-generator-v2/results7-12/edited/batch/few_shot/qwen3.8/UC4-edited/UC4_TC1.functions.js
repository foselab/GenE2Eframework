import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { enterValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndOpenSaveTool = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Execute precondition UC1
    await enterValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    // Step 1: Access SAVE section
    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.open();
    // modified here
    await saveToolPage.clickStep2Investments();
    
    // Step 2: Verify interface elements
    await expect(saveToolPage.step2Tab).toBeVisible({ timeout: 10000 });
    await expect(saveToolPage.addInvestmentButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC1_ID1', 'Accedi alla sezione SAVE e verifica gli elementi', 'L\'interfaccia si apre correttamente', 'Elementi SAVE visibili', true, '', executionTime);
    }
};