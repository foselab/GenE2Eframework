export const attemptDirectDashboardAccess = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Tenta di accedere direttamente alla dashboard tramite URL');
  }
  await page.goto(process.env.E2E_DASHBOARD_URL);
  
  if (reporter) {
    reporter.addStep('Viene richiesta la registrazione o il login per procedere');
  }
};