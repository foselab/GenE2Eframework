import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const openDashboard = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Seleziona la voce di menù relativa alla dashboard');
  }
  
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickDashboardLink();
  
  if (reporter) {
    reporter.addStep('La sezione della dashboard si apre correttamente');
  }
};