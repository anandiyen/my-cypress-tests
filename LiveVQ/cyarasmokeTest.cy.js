//import { contains } from '../../../node_modules/cypress/types/jquery/index';
import {dashboard} from '../../support/pageObjects/dashboardPage'
describe('Login to portal', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
it('Check Menus', () => {
    cy.CyaraLogin();
    cy.get('h1[role=heading]',{ timeout: 50000 }).should('contain', 'Home')
   cy.get ('span[data-nav-menu-name="BuildMenu"]').click()
   cy.get('#BuildMenu li[data-nav-menu-name=ContactPointLibrary]').should('contain', 'Contact Point Library')
   cy.get('#BuildMenu li[data-nav-menu-name=MonitorLibrary]').should('contain', 'Monitor Library')
   cy.get('#BuildMenu li[data-nav-menu-name=ScheduleLibrary]').should('contain', 'Schedule Library')
   cy.get('#BuildMenu li[data-nav-menu-name=ContactPointLibrary]').click()
   cy.get('div.c-header-strip',{ timeout: 12000 }).should('contain', 'Contact Points')
 
   /* cy.get('span button[type=button][aria-haspopup="true"]').should('contain','Add New Contact Point')
   cy.get('span button[type=button][aria-label="menu toggling button"]').should('exist')
   cy.get('input[placeholder="Search Contact Points"]').should('exist')
   cy.get('.c-grid-top-header span .k-button-text').should('contain','Refresh')
   cy.get('[aria-label="Contact Points Grid"] [role=columnheader][aria-colindex="1"] span.k-column-title').should('contain','Contact')
   cy.get('[aria-label="Contact Points Grid"] [role=columnheader][aria-colindex="2"] span.k-column-title').should('contain','Channel')
   cy.get('[aria-label="Contact Points Grid"] [role=columnheader][aria-colindex="3"] span.k-column-title').should('contain','Country')
   cy.get('[aria-label="Contact Points Grid"] [role=columnheader][aria-colindex="4"] span.k-column-title').should('contain','Incident trendline')
   cy.get('[aria-label="Contact Points Grid"] [role=columnheader][aria-colindex="5"] span.k-column-title').should('contain','Uptime last 30 days')
   cy.get('[aria-label="Contact Points Grid"] [role=columnheader][aria-colindex="6"] span.k-column-title').should('contain','Tags')
   cy.get('[aria-label="Contact Points Grid"] [role=columnheader][aria-colindex="7"] span.k-column-title').should('contain','Monitoring')
   cy.get('[aria-label="Contact Points Grid"] [role=columnheader][aria-colindex="8"] span.k-column-title').should('contain','Action Menu')
   
   // Create Contact Point
    cy.get('span button[type=button][aria-haspopup="true"]').click()
    cy.get('.k-card-title',{ timeout: 10000 }).should('contain','Contact Point Details')
 */    function generateRandom() {
        var text = "";
        var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    
        for (var i = 0; i < 6; i++)
          text = Math.floor(Math.random() * 2500) + 97000;
    
        return text;
      }
       
       // cy.get('input[name=contactPointNumberInput]').type(generateRandom() + "@callenginenext")

    /*   let contactPointNumber;
      cy.get("input[name=contactPointNumberInput]").invoke('val').then(val => {
        contactPointNumber = val
      }).then(() => {
          // send the request here using the `username` variable
          cy.log('contactPointNumber: ' + contactPointNumber);
      */
   
     /*  cy.get('button[role=button] span.k-button-text').should('contain','Save Contact Point')
      cy.get('button[role=button] span.k-button-text').click()
      // check contact point is saved
      cy.get('[aria-label="Contact Points Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]').should('contain',contactPointNumber)
 */     
//});

    cy.get ('nav[aria-label="Navigation"] nav span.k-bottom-nav-item[aria-current=true]').click()
    cy.get('li[aria-label="Monitor Library"]').click()
    cy.get('div.c-header-strip',{ timeout: 12000 }).should('contain', 'Monitors')
    cy.get('div.c-header-strip p strong').should('contain', ' Account Time: ')
    
    cy.get('.k-appbar-top div.k-appbar-section span button[role=button]').should('contain','Add Monitor')
    
    // click new monitor
    cy.get('.k-appbar-top div.k-appbar-section span button[role=button]').click()
    cy.get('div.k-appbar .k-appbar-section h1',{ timeout: 12000 }).should('contain', 'New Monitor')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label=Summary]').should('exist')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Contact Points"]').should('exist')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Carriers"]').should('exist')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Test Flows"]').should('exist')
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Schedule"]').should('exist')
    cy.get('div.k-appbar .k-appbar-section div label').should('contain', 'Enabled')
    cy.get('div.k-appbar .k-appbar-section div label').should('contain', 'Account')
    
    // Enter monitor details
    cy.get('input[name=monitorName]').type("AutoMonitor" + generateRandom())
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Contact Points"]').click()
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Carriers"]').click()
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Test Flows"]').click()
    cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Schedule"]').click()
    // check schedule text
    cy.get('div.k-content p').should('contain', 'No Schedule yet. Click Add schedule to begin.')
    cy.get('div.k-content button span.k-button-text').should('contain', 'Add Schedule')
});
});