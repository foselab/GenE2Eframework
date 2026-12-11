import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { enterValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndTestUsability = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Execute precondition UC1
    await enterValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.open();
    
    // Step 1: Perform common operations
    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    await saveToolPage.fillInvestmentName('Test Investment');
    await saveToolPage.clickApply();
    
    // Step 2: Evaluate clarity (Verify the investment is visible)
    await expect(saveToolPage.page.getByText('Test Investment', { exact: false }).first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC4_ID1', 'Esegui operazioni comuni e valuta usabilità', 'Operazioni eseguite senza difficoltà', 'Investimento visibile', true, '', executionTime);
    }
};