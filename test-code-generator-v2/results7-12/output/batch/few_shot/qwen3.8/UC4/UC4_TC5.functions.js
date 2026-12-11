import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { enterValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndTestBoundary = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Execute precondition UC1
    await enterValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.open();
    
    // Step 1: Insert boundary values
    await saveToolPage.clickAddInvestment();
    await saveToolPage.waitForInvestmentForm();
    // Using a long string as a boundary value for the name field
    const boundaryName = 'A'.repeat(255); 
    await saveToolPage.fillInvestmentName(boundaryName);
    await saveToolPage.clickApply();
    
    // Step 2: Verify behavior
    await expect(saveToolPage.page.getByText(boundaryName, { exact: false }).first()).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC5_ID1', 'Inserisci valori limite e verifica comportamento', 'Sistema gestisce valori limite', 'Valore limite visibile', true, '', executionTime);
    }
};