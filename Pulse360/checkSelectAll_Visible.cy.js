import {dashboard} from '../../support/pageObjects/dashboardPage'
import {pulse360Page} from '../../support/pageObjects/pulse360Page'
import {monitor} from '../../support/pageObjects/monitorPage'
describe('CheckMonitorScreen', function () {
  let totalCount1;
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
it('Check SelectAll and Visible for contact points', () => {
    cy.CyaraLogin();
    cy.get('h1[role=heading]',{ timeout: 50000 }).should('contain', 'Home')
   cy.get ('span[data-nav-menu-name="BuildMenu"]').click()
   cy.get ('[data-nav-menu-name="MonitorLibrary"]').click()

   //  cy.get('li[aria-label="Monitor Library"]').click()
    pulse360Page.pageTitle().should('contain', 'Monitors')
    monitor.AddMonitor().should('exist')
  //cy.get('.k-appbar-top div.k-appbar-section button[role=button]',{ timeout: 20000 }).should('contain','Add Monitor')
   
    cy.visit('https://phoenix.cyara-qa.com/cyara-app/9768/monitor/create');
    
    // click new monitor
   // cy.get('.k-appbar-top div.k-appbar-section button[role=button]').click()
   pulse360Page.pageTitle().should('contain', 'New Monitor')
   // cy.get('div.k-appbar .k-appbar-section h1',{ timeout: 12000 }).should('contain', 'New Monitor')
   monitor.ContactPointsTAB().click()
     //cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Contact Points"]').click()
    //cy.wait(3000)
    cy.get('.c-grid-action-container button[role=button] .k-button-text',{ timeout: 80000 }).should('exist')
    let totalCount;
    pulse360Page.gridPageDisplayText().should('exist')
  .invoke('text')
  .then((text) => {
    const match = text.match(/of (\d+) Contact Point/);
    if (match) {
       totalCount = match[1]; 
      cy.log(totalCount); 
      cy.wrap(totalCount).as('totalFlows');
      totalCount1 = totalCount;
      cy.log("Total count inside" + totalCount1)
    }
  
  cy.log("Total count outside" + totalCount1)
  // check visible
  pulse360Page.gridButtons().invoke('show').contains('Select Visible').click()
  cy.log("Total count ouside" + totalCount1)
  cy.then(function () {
    cy.get('@totalFlows').then((totalFlows) => {
      cy.log(`Total Flows Select Visible: ${totalFlows}`); 
      pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Contact Point(s). (20 Selected)`)
      cy.get('[aria-rowindex="2"] input[type=checkbox]').click()
      pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Contact Point(s). (19 Selected)`)
  
 
    });
  });
 
  // check select all
  pulse360Page.gridButtons().invoke('show').contains('Select All').click()
  cy.then(function () {
    cy.get('@totalFlows').then((totalFlows) => {
      const reducedFlows = totalFlows - 1
      cy.log(`Total Contact Select All: ${reducedFlows}`); 
      cy.log(`Total Contact reduceflows: ${reducedFlows}`); 
      pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Contact Point(s). (${totalFlows} Selected)`)
      cy.get('[aria-rowindex="2"] input[type=checkbox]').click()
      pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Contact Point(s). (${reducedFlows} Selected)`)

    });
  });
  });

   pulse360Page.gridButtons().invoke('show').contains('Select Visible').click()
  cy.then(function () {
   cy.get('@totalFlows').then((totalFlows) => {
    cy.log("Select Visible after select all failing");
    pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Contact Point(s). (20 Selected)`)
   });
 });

 });
 

 // TEst FLOW
 it('Check SelectAll and Visible for TEST FLOW', () => {
  cy.CyaraLogin();
  cy.get('h1[role=heading]',{ timeout: 50000 }).should('contain', 'Home')
 cy.get ('span[data-nav-menu-name="BuildMenu"]').click()
 cy.get ('[data-nav-menu-name="MonitorLibrary"]').click()
  pulse360Page.pageTitle().should('contain', 'Monitors')
  cy.get('.k-appbar-top div.k-appbar-section button[role=button]',{ timeout: 20000 }).should('contain','Add Monitor')
 
   cy.visit('https://phoenix.cyara-qa.com/cyara-app/9768/monitor/create');
  
  // click new monitor
 // cy.get('.k-appbar-top div.k-appbar-section button[role=button]').click()

  cy.get('div.k-appbar .k-appbar-section h1',{ timeout: 12000 }).should('contain', 'New Monitor')
  cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Test Flows"]').click()
  //cy.wait(3000)
  pulse360Page.gridButtons().should('exist')
  let totalCount;
  pulse360Page.gridPageDisplayText() 
.invoke('text')
.then((text) => {
  const match = text.match(/of (\d+) Test Flows/);
  if (match) {
    totalCount = match[1]; 
    totalCount1 = totalCount;
    Cypress.env('totalFlows', totalCount);
    cy.log("Total count inside" + totalCount1)
    cy.log(totalCount); 
    cy.wrap(totalCount).as('totalFlows');
  }
});
// for testing env variable usage
cy.then(() => {
cy.log("Total count outside" + Cypress.env('totalFlows'));
})
// check visible
pulse360Page.gridButtons().invoke('show').contains('Select Visible').click()
cy.then(function () {
  cy.get('@totalFlows').then((totalFlows) => {
    cy.log(`Total Flows Select Visible: ${totalFlows}`); 
    pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Test Flows. (20 Selected)`)
    cy.get('[aria-rowindex="2"] input[type=checkbox]').click()
    pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Test Flows. (19 Selected)`)

  });
});

// check select all
pulse360Page.gridButtons().invoke('show').contains('Select All').click()
cy.then(function () {
  cy.get('@totalFlows').then((totalFlows) => {
    const reducedFlows = totalFlows - 1
    cy.log(`Total Flows Select All: ${reducedFlows}`); 
    pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Test Flows. (${totalFlows} Selected)`)
    cy.get('[aria-rowindex="2"] input[type=checkbox]').click()
    pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Test Flows. (${reducedFlows} Selected)`)
    pulse360Page.gridButtons().invoke('show').contains('Select All').click()
    // remove and again select all this is failing
    pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Test Flows. (${totalFlows} Selected)`)
    cy.log("Above is failing")
  });
});

// again click select visible
pulse360Page.gridButtons().invoke('show').contains('Select Visible').click()
cy.then(function () {
 cy.get('@totalFlows').then((totalFlows) => {
  cy.log("Select Visible after select all");
  pulse360Page.gridPageDisplayText().should('contain', `Displaying 1-20 of ${totalFlows} Test Flows. (20 Selected)`)
 });
});

});

});