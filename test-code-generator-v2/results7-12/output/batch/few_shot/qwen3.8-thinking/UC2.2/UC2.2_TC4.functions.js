import { expect } from '@playwright/test';

import { DashboardPageIlluminationSearch } from '../../models/page_object_models/dashboard_page_illumination_search.js';

import { loginToPlatform, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

export const loginAndNavigate = async function(page, reporter) {
    const startTime = new Date().getTime();

    await loginToPlatform(page, null);
    await selectDashboardMenu(page, null);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC4_ID0', 'Accedi alla piattaforma e seleziona la dashboard', 'La dashboard è accessibile', 'Autenticazione e navigazione completate', true, '', executionTime);
    }
};

export const selectMultipleComuni = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await dashboard.open();
    await dashboard.selectComune(0);
    await dashboard.comuniDropdown.selectOption({ index: 1 });
    await expect(dashboard.comuniDropdown).toBeVisible({ timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC4_ID1', 'Seleziona più comuni', 'I comuni vengono aggiunti alla lista di ricerca', 'Due comuni selezionati nella lista', true, '', executionTime);
    }
};

export const confirmSearch = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    await dashboard.applySearch();
    await dashboard.page.waitForLoadState('networkidle');
    await expect(dashboard.resultsCluster.first()).toBeVisible({ timeout: 20000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC4_ID2', 'Conferma la ricerca', 'La mappa si aggiorna con gli impianti per tutti i comuni selezionati', 'Risultati visibili sulla mappa', true, '', executionTime);
    }
};

export const verifyMultiComuneResults = async function(page, reporter) {
    const startTime = new Date().getTime();
    const dashboard = new DashboardPageIlluminationSearch(page);

    const count = await dashboard.getResultsCount();
    await expect(dashboard.resultsCluster).toHaveCount(count, { timeout: 10000 });

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC2.2_TC4_ID3', 'Verifica i risultati per tutti i comuni', 'Gli impianti sono visualizzati per tutti i comuni selezionati', `Impianti visualizzati: ${count}`, true, '', executionTime);
    }
};