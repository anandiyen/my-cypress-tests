
import {dashboard} from '../../support/pageObjects/dashboardPage'
import {pulse360Page} from '../../support/pageObjects/pulse360Page'
describe('CheckMonitorScreen', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
it('Check Monitor Validations', () => {
    cy.CyaraLogin();
    cy.get('h1[role=heading]',{ timeout: 50000 }).should('contain', 'Home')
   cy.get ('span[data-nav-menu-name="BuildMenu"]').click()
   cy.get ('[data-nav-menu-name="MonitorLibrary"]').click()

   //  cy.get('li[aria-label="Monitor Library"]').click()
    pulse360Page.pageTitle().should('contain', 'Monitors')
    //cy.get('div.c-header-strip p strong').should('contain', ' Account Time: ')
    
    cy.get('.k-appbar-top div.k-appbar-section button[role=button]').should('contain','Add Monitor')
    
    // click new monitor
    cy.get('.k-appbar-top div.k-appbar-section button[role=button]').click()
    cy.get('div.k-appbar .k-appbar-section h1',{ timeout: 12000 }).should('contain', 'New Monitor')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label=Summary]').should('exist')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Contact Points"]').should('exist')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Carriers"]').should('exist')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Test Flows"]').should('exist')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Schedule"]').should('exist')
    cy.get('div.k-appbar .k-appbar-section div label').should('contain', 'Enabled')
    cy.get('div.k-appbar .k-appbar-section div label',{ timeout: 15000} ).should('contain', 'Account')
    /* function generate_random_string(string_length) {
      let random_string = '';
      let random_ascii;
      for(let i = 0; i < string_length; i++) {
          random_ascii = Math.floor((Math.random() * 25) + 97);
          random_string += String.fromCharCode(random_ascii)
      }
      return random_string
  } */
    // Monitor Name Validations
    // Blank Monitor Name ie click save button
  pulse360Page.saveButton().click()
  pulse360Page.validationMessage(2000).should('contain', 'Enter monitor name')
   //const randomString = generate_random_string(257)

    cy.generateRandomString(257).then((monitorName) => {
         cy.get('input[name=monitorName]').type(monitorName)
       });
  //  cy.get('input[name=monitorName]').type(generate_random_string(257))
    pulse360Page.saveButton().click()
    pulse360Page.validationMessage().should('contain', 'Monitor name must be less than or equal to 256 characters')
    cy.get('input[name=monitorName]').clear()
    // enter valid monitor name
    
    let monitorName;
    cy.generateRandomString(56).then((str) => {
      monitorName = str
      cy.get('input[name=monitorName]').type("Auto" + monitorName)
    });
    cy.then(() => {
    cy.log("Auto" + monitorName)
    });
    //cy.get('input[name=monitorName]').type(monitorName)
    pulse360Page.saveButton().click()
    pulse360Page.validationMessage().should('contain', 'You must choose at least one Contact Point')
    
     cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Contact Points"]').click()
     
     // check atleast one contact point exists
     cy.get('[aria-label="Contact Point Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]',{ timeout: 25000 }).should('exist')
    
     // Click first checkbox to select contact point
  cy.get('[aria-label="Contact Point Grid"] .k-grid-container [role=rowgroup] [aria-rowindex="2"] input[type=checkbox]').click()
 
  // click add to monitor for contact point
  cy.get('.c-grid-top-header span button[role=button]').click()
  cy.get('div.k-stack-layout [role="tabpanel"] div.k-stack-layout div.k-stack-layout div').should('contain', 'Contact Points in Monitor: 1')
 // Check Carrier
 cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Carriers"]').click()
 cy.get('[aria-label="Carrier Grid"] .k-grid-container [role=rowgroup] [aria-rowindex="2"] [aria-colindex="1"]').should("exist")
 cy.get('label[for=chooseOriginationCarrierLabelEnabled]').should('exist')
  // table headers
  cy.get('[aria-label="Carrier Grid"] .k-table-row [aria-colindex="1"] .k-column-title').should('contain', 'Contact Point')
  cy.get('[aria-label="Carrier Grid"] .k-table-row [aria-colindex="2"] .k-column-title').should('contain', 'Calling from Carrier')
  cy.get('[aria-label="Carrier Grid"] .k-table-tbody[role=rowgroup] input[role=combobox]').should('exist')
  cy.get('[aria-label="Carrier Grid"] .k-table-tbody[role=rowgroup] input[role=combobox]').click()

 // check add testcase to monitor
 pulse360Page.saveButton().click()
 pulse360Page.validationMessage().should('contain', 'You must choose at least one Test Flow')
   
 cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Test Flows"]').click()
 cy.get('[aria-label="Testcase Grid"] .k-grid-container [role=rowgroup] [aria-rowindex="2"] [aria-colindex="1"] input[type=checkbox]').click()
 cy.get('.c-grid-top-header span button[role=button]').click()
 cy.get('div.k-stack-layout [role="tabpanel"] div.k-stack-layout div.k-stack-layout div').should('contain', 'Total Test Flows in Monitor: 1')
   
  // schedule
cy.get('div.k-appbar-section div.k-stack-layout button[name="btnSave"]').click()
cy.get('div[role=alert]').should('contain', 'Select a schedule')
 cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Schedule"]').click()
    // check schedule text
    cy.get('div.k-content p').should('contain', 'No Schedule yet. Click Add schedule to begin.')
    cy.get('div.k-content button span.k-button-text').should('contain', 'Add Schedule')
    cy.get('div.k-content button span.k-button-text').click()
    cy.get('div.k-window.k-dialog .k-stack-layout button[type=submit]').click()
    // schedule is required
    pulse360Page.validationMessage().should('contain', 'Required')
    // test flow is required
    pulse360Page.validationMessage().should('contain', 'Required')
    // click schedule type dropdown
   // cy.get('span.k-dropdownlist[aria-label="Schedule Type"]').click()
   cy.get('span.k-dropdownlist[aria-label="Schedule Type"] span.k-input-value-text').click()
   //cy.get('li.k-list-item[id$="-0"]').contains('MainSchedule').click()
   cy.get('li.k-list-item[id$="-0"]').click()


   cy.get('div.k-multiselect div.k-input-values').click()
   cy.get('li.k-list-item[id$="-0"]').click()
   
   cy.get('button[type=submit]').click();
   cy.get('k-window k-dialog').should('not.exist')
   cy.get('.k-scheduler-layout .k-scheduler-group .k-scheduler-row div.k-scheduler-cell div').should('contain','Sunday')
   //pulse360Page.saveButton().should('contain', 'Save')
   pulse360Page.saveButton().click()
   pulse360Page.validationMessage(35000).should('contain', 'Monitor saved successfully')
   cy.get('.k-breadcrumb #monitor-breadcrumb').click()
   cy.then(() => {cy.log("Auto" + monitorName)})
   cy.then(() => {
    monitorName ="Auto" + monitorName
    cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]',{ timeout: 12000 }).contains(monitorName)
    cy.get('.c-grid-top-header .k-textbox input').type(monitorName)
    cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]',{ timeout: 12000 }).should('contain',monitorName)
  
  })
   
  
 //  cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]').should('contain',cy.then(() => {"Auto" + monitorName}))
  cy.wait(2000);
  //cy.get('.c-grid-pager-container span[role=status]',{ timeout: 12000 }).should('contain', 'Displaying 1-')
  cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] [data-grid-row-index="0"] button[title="Other Actions"]',{ timeout: 12000 }).click()
 cy.get('span.k-link.k-menu-link',{ timeout: 12000 }).click()
  cy.get('[role=dialog] .k-window-title.k-dialog-title',{ timeout: 12000 }).should('contain', 'Delete Monitor')
  cy.get('[role=dialog] button[type=submit]').click()
  pulse360Page.validationMessage(30000).should('contain', 'Monitor deleted')
  cy.get('.k-table-td',{ timeout: 10000 }).should('contain','No records available')
   });
});