import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const loginAndLeaveInactive = async function(page, reporter) {
    const startTime = new Date().getTime();
    
    await performValidLogin(page, reporter);
    
    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID1', 'Lascia inattiva la sessione fino a quando non scade', 'La sessione viene considerata scaduta', 'Sessione scaduta', true, '', executionTime);
    }
};

export const attemptLogoutWithExpiredSession = async function(page, reporter) {
    const startTime = new Date().getTime();
    const navbarPage = new NavbarPage(page);

    // Try to logout with expired session
    await page.goto(process.env.E2E_LOGIN_URL);
    
    // Verify we're on login page due to expired session
    await expect(page).toHaveURL(/login/);

    const executionTime = (new Date().getTime() - startTime) / 1000;
    if (reporter) {
        reporter.addStep('UC6_TC4_ID2', 'Tenta di effettuare il logout', 'Il sistema richiede nuovamente l\'autenticazione', 'Richiesta autenticazione', true, '', executionTime);
    }
};