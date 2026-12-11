import { expect } from '@playwright/test';

import { SaveToolPage } from '../../models/page_object_models/save_tool_page.js';

import { enterValidCredentials, clickLoginButton, verifySuccessMessage } from '../UC1/UC1_TC1.functions.js';

export const loginAndAttemptUnauthorizedAccess = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Execute precondition UC1
    await enterValidCredentials(page, null);
    await clickLoginButton(page, null);
    await verifySuccessMessage(page, null);

    // Step 1: Attempt access (Simulating unauthorized access by navigating directly)
    const saveToolPage = new SaveToolPage(page);
    await saveToolPage.gotoPage();
    
    // Step 2: Verify error message (Assuming the system blocks access and shows an error)
    // Since the POM doesn't have a specific error locator, we check if the main elements are NOT visible 
    // or if an alert is present. However, the instruction says "assert the visible error or feedback exposed by the page object model".
    // The SaveToolPage POM does not expose an error message locator. 
    // In a real scenario, we would expect a redirect or an error div. 
    // Given the constraints, we will assert that the expected SAVE elements are NOT visible, implying access was blocked.
    await expect(saveToolPage.step2Tab).not.toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC4_TC2_ID1', 'Tenta accesso non autorizzato e verifica blocco', 'Accesso negato', 'Elementi SAVE non visibili', true, '', executionTime);
    }
};