import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

export const openCensusSheetSection = async ({ page, reporter }) => {
  if (reporter) {
    reporter.addStep('Seleziona la voce del menù laterale relativa alle schede censimento');
  }
  
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickCensusSheetLink();
  
  if (reporter) {
    reporter.addStep('La sezione delle schede censimento si apre correttamente');
  }
};