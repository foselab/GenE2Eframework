import { expect } from '@playwright/test';
// modified here
import { LoginPage } from '../../models/page_object_models/login_page.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const navigateToDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();
    const sidebarPage = new SidebarPage(page);

    await sidebarPage.clickDashboardLink();
    await expect(page).toHaveURL(/.*dashboard.*/, { timeout: 20000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID2', 'Seleziona la voce di menù relativa alla dashboard', 'La sezione della dashboard si apre correttamente', 'URL della dashboard visibile', true, '', executionTime);
    }
};

export const loginAndOpenHomePage = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Since the precondition is UC1 (login), we need to perform the login
    const loginPage = new LoginPage(page);
    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    
    // Verify we are on the home page after login
    await expect(page).toHaveURL(/.*home.*/, { timeout: 20000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2_TC1_ID1', 'Accedi alla piattaforma come utente registrato', 'La home page della piattaforma è visibile', 'Home page visibile', true, '', executionTime);
    }
};