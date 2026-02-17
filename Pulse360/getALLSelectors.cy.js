import { pulse360Page } from '../../support/pageObjects/pulse360Page'
import { contactpoint } from '../../support/pageObjects/contactpointPage';
describe('GetSelectors', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
it('Get all selectors', () => {

//cy.visit('https://phoenix.cyara-qa.com/CyaraWebportal');

cy.CyaraLogin();
    pulse360Page.gotoContactPointsPage();
  contactpoint.AddNewContactPoint().click()
  cy.document().then((doc) => {
    const elements = doc.querySelectorAll('input, select, button, textarea');
    const results = [];
  
    elements.forEach(el => {
      let labelText = '';
  
      // Check if a label exists with "for" attribute
      if (el.id) {
        const label = doc.querySelector(`label[for="${el.id}"]`);
        if (label) labelText = label.innerText.trim();
      }
  
      // Fallback: Check if the control is wrapped inside a <label> tag
      if (!labelText) {
        const parentLabel = el.closest('label');
        if (parentLabel) labelText = parentLabel.innerText.trim();
      }
  
      // Get class name
      const className = el.className?.trim() || '(no class)';
  
      // Build CSS selector
      let selector = el.tagName.toLowerCase();
      if (el.id) selector += `#${el.id}`;
      if (className && className !== '(no class)') {
        selector += '.' + className.replace(/\s+/g, '.');
      }
  
      results.push({
        label: labelText || '(no label)',
        selector,
        className
      });
    });
  
    // Log each element with its label and selector
    results.forEach(({ label, selector, className }) => {
      cy.log(`Label: ${label}, Selector: ${selector}, Class: ${className}`);
    });
  });
  
/* cy.document().then((doc) => {
  const elements = doc.querySelectorAll('*');
  const selectors = new Set();

  elements.forEach(el => {
    let sel = el.tagName.toLowerCase();
    if (el.id) sel += `#${el.id}`;
    if (el.className && typeof el.className === 'string') {
      sel += '.' + el.className.trim().replace(/\s+/g, '.');
    }
    selectors.add(sel);
  });

  cy.log('Unique selectors:');
  selectors.forEach(sel => cy.log(sel));
}); */
})
})