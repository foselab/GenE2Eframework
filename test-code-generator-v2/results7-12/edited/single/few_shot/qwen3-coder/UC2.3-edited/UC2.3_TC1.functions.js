import { expect } from '@playwright/test';
// modified here
import { LoginPage } from '../../models/page_object_models/login_page.js';

import { DashboardPageGeneralDataTable } from '../../models/page_object_models/dashboard_page_general_data_table.js';

export const navigateToDashboard = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    // Since the precondition is UC2 (login), we need to perform the login
    const loginPage = new LoginPage(page);
    await loginPage.login(process.env.EMAIL, process.env.PASSWORD);
    await loginPage.waitForAuthentication();
    
    // Verify we are on the home page after login
    await expect(page).toHaveURL(/.*home.*/, { timeout: 20000 });
    
    // Navigate to dashboard
    const sidebarPage = new SidebarPage(page);
    await sidebarPage.clickDashboardLink();
    await expect(page).toHaveURL(/.*dashboard.*/, { timeout: 20000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID1', 'Accedi alla sezione dashboard tramite il menù apposito', 'La sezione dashboard viene visualizzata correttamente', 'URL della dashboard visibile', true, '', executionTime);
    }
};

export const scrollToGeneralDataTable = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    await dashboardPage.open();
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID2', 'Scorri nella pagina fino a visualizzare la sezione tabellare dedicata ai dati generali', 'La tabella dei dati generali è visibile e contiene le informazioni attese', 'Tabella dati generali visibile', true, '', executionTime);
    }
};

export const verifyTablePagination = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboardPage = new DashboardPageGeneralDataTable(page);

    // Verify table is visible
    await expect(dashboardPage.dataTable).toBeVisible({ timeout: 10000 });
    
    // Verify pagination controls are visible
    await expect(dashboardPage.nextButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.pageOneLink).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.elementsDropdown).toBeVisible({ timeout: 10000 });
    
    // Verify sorting buttons are visible
    await expect(dashboardPage.regionSortButton).toBeVisible({ timeout: 10000 });
    await expect(dashboardPage.pointsLightSortButton).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.3_TC1_ID3', 'Verifica che sia possibile scorrere tra i comuni disponibili e modificare gli elementi visualizzati per pagina', 'Le funzionalità di scrolling e selezione del numero di elementi per pagina funzionano correttamente', 'Controlli di paginazione visibili', true, '', executionTime);
    }
};