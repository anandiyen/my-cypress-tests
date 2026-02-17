//import { contains } from '../../../node_modules/cypress/types/jquery/index';
import {dashboard} from '../../support/pageObjects/dashboardPage'
describe('Login to portal', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
it('Check Menus', () =>
{
//cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
 const checkFullVersion = "Version: 26.2.16438"
    const checkVersion = "26.2.16438"
   // cy.loginBySSO();
//const checkFullVersion = "Version: 25.9.16214"
 // const checkVersion = "25.9.16214"
    // local
    //cy.ResolveAXLoginLocal()
   // Staging
   //cy.LiveVQLoginStaging()
// Training
//cy.LiveVQLoginTraining();
// Play ground
// cy.visit('https://livevq-plgrnd.cyaraportal.com/')
// cy.get("#Username").type("gruffalo.tester")
// cy.get("#Password").type("Password@123!",{log:false})
// cy.get("#loginButton").click()
//cy.visit('https://centene.resolveax.cyara.com');
//cy.visit('https://hckusp.resolveax.cyara.com');
//cy.visit('https://docusign.resolveax.cyara.com');
//cy.visit('https://blueshield.resolveax.cyara.com/')
//cy.visit('https://aa.resolveax.cyara.com/')
//cy.visit('https://prudential.resolveax.cyara.com/')
//cy.visit('https://adp.resolveax.cyara.com')
//cy.SmokeTestLogin()
//cy.LiveVQLoginProdUS()

// siemens
/* cy.visit('https://siemens.resolveax.cyara.com/')
cy.get("#Input_Username").type("resolveax-test-user.siemens")
cy.get("#Input_Password").type("3hk^KP8GbmDB824@",{log:false})
cy.get("#loginButton").click() */
 
//cy.visit('https://knauf.resolveax.cyara.com/')
//cy.get("#Input_Username").type("resolveax-test-user.knauf")
//cy.get("#Input_Password").type("Lu@nTr@n123!",{log:false})
//cy.get("#Input_Username").type("qa.tester2")
//cy.get("#Input_Password").type("PAaaaaaW#$r4!",{log:false})
//cy.get("#loginButton").click() 

//// New customer login test login failing
 //cy.visit('https://dexcom.resolveax.cyara.com/')
 //cy.get("#Input_Username").type("resolveax-test-user.dexcom")
 //cy.get("#Input_Password").type("Lu@nTr@n123!",{log:false})
 //cy.get("#loginButton").click()
////

//cy.visit('https://nab.resolveax.cyara.com')
//cy.visit('https://nabqa.resolveax.cyara.com')
//cy.visit('https://telstra-qa.resolveax.cyara.com/')
//cy.visit('https://telstra.resolveax.cyara.com/')
//cy.visit('https://nzaa.resolveax.cyara.com/')

//cy.visit('https://vodnzsi.resolveax.cyara.com');
//cy.visit('https://nabqa.resolveax.cyara.com/')
//cy.visit('https://airnz.resolveax.cyara.com/')

//cy.visit('http://navman.livevq.cyara.com/')
//cy.visit('https://ato-qa.livevq.cyara.com/')
//cy.visit('https://irdnz.resolveax.cyara.com/')

//cy.LiveVQLoginProd()
//cy.visit('https://swisscom.resolveax.cyara.com');
//cy.LiveVQLoginProdUK()
       cy.get('cyara-navbar.hydrated',{ timeout: 90000 }).shadow()
      
       cy.get('.cyara-livevq-header__title',{ timeout: 50000 }).should('contain', 'Voice Quality')
     //cy.get('.live-feedback',{ timeout: 10000 }).should('not.be.visible')
       
     // Check VQ monitoring filter panel default is Today
      
        cy.get('mat-drawer cyara-button2:nth-child(1) button').contains('Clear Filters')
        cy.get('mat-drawer cyara-button2:nth-child(2) button').contains('Apply')
     
        // Filter preset and save button is there
        cy.get('cyara-filter-presets-selector cyara-advanced-select2 kendo-dropdownlist').should('exist')
        cy.get('mat-drawer cyara-button2[type=primary-new]  button').contains('Save')

        // VQ team,site and tag list filter should be there
         cy.get('cyara-teams-context-selector[formcontrolname=teams] input').should('exist')
         cy.get('cyara-sites-context-selector[formcontrolname=sites] input').should('exist')
         cy.get('cyara-tags-context-selector[formcontrolname=tags] input').should('exist')
         cy.get(' cyara-select2[formcontrolname=period] select').should('exist')
         
         // Check outcome,call quality,direction is not there for team monitoring
         cy.get('cyara-outcome-context-selector[formcontrolname=outcomes] input').should('not.exist')
         cy.get('cyara-quality-context-selector[formcontrolname=qualities] input').should('not.exist')
         cy.get('cyara-direction-context-selector[formcontrolname=directions]').should('not.exist')
 
        cy.get('mat-panel-description div strong').contains('Today...')
                
        //Tag list is there 
        cy.get('kendo-tabstrip').its.length > 0
        // team list
        cy.get('kendo-tabstrip ul li:nth-child(1)').its.length > 0
        // tags list
        cy.get('kendo-tabstrip ul li:nth-child(2)').its.length > 0
        // sites list
        cy.get('kendo-tabstrip ul li:nth-child(3)').its.length > 0
       
         
        // Check Monitroing->  Voice Quality Elements
        // View Trends checkbox, show all check box and labels are there
        cy.get('#viewTrend > .k-switch-track').should('have.length', 1)
        cy.get('cyara-monitoring-control-panel #viewTrend > .k-switch-track').should('have.length', 1)
        cy.get('cyara-monitoring-control-panel [for=showAll]').contains('Show all teams')
        cy.get('cyara-monitoring-control-panel [for=viewTrend]').contains('View Trend')
       
        // Check All elements on Context filter Clear,Refresh and Edit buttons are there
       // cy.get('cyara-time-range-context dx-range-selector')
        cy.get('mat-panel-description label')
        .contains('Auto Refresh')
        cy.get('mat-panel-description label')
        .contains('5 mins')
        cy.get('cyara-time-range-context dx-range-selector').its.length > 0

        // Refresh button
        cy.get('mat-panel-description cyara-button2 button[aria-label=Refresh]').should('have.length', 1)
       
        // Total tabs are 4
        cy.get('kendo-tabstrip ul li').should('have.length', 4)
        // Monitoring TABS check
        cy.get('kendo-tabstrip ul li:nth-child(1)').contains('By Team')
      
        cy.get('kendo-tabstrip ul li:nth-child(2)').contains('By Tag')
        cy.get('kendo-tabstrip ul li:nth-child(2)').click()
        cy.get('cyara-select2[formcontrolname=tagName]').its.length > 0

        cy.get('kendo-tabstrip ul li:nth-child(3)').contains('By Site')
        cy.get('kendo-tabstrip ul li:nth-child(3)').click()
        cy.get('cyara-monitoring-control-panel [for=showAll]').contains('Show all sites')
        
        // Agent Monitoring
        cy.get('kendo-tabstrip ul li:nth-child(4)').contains('By Agent')
        cy.get('kendo-tabstrip ul li:nth-child(4)').click()
        cy.get('cyara-input').should('exist')
        cy.get('cyara-checkbox.hydrated').contains('Show all agents')

        ////////// Agent environment
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Monitoring"]').click()
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Monitoring"]>ul>li>a[data-title="Agent Environment"]').click()
cy.get('.cyara-livevq-header__title').contains('Agent Environment')

// Total tabs are 3
cy.get('kendo-tabstrip ul li').should('have.length', 3)
    
 cy.get('kendo-tabstrip ul li:nth-child(2)').contains('By Tag')
 cy.get('kendo-tabstrip ul li:nth-child(2)').click()
 cy.get('cyara-select2[formcontrolname=tagName]').its.length > 0

 cy.get('kendo-tabstrip ul li:nth-child(3)').contains('By Site')
 cy.get('kendo-tabstrip ul li:nth-child(3)').click()

 // Call outcome menu
 cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
 .find('.menu-item[data-title="Monitoring"]').click()
 cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
 .find('.menu-item[data-title="Monitoring"]>ul>li>a[data-title="Call Outcome"]').click()
 cy.get('.cyara-livevq-header__title').contains('Call Outcome')
 
   // Call outcomes team,site,tag and direction list filter should be there
   cy.get('cyara-teams-context-selector[formcontrolname=teams] input').should('exist')
   cy.get('cyara-sites-context-selector[formcontrolname=sites] input').should('exist')
   cy.get('cyara-tags-context-selector[formcontrolname=tags] input').should('exist')
   cy.get(' cyara-select2[formcontrolname=period] select').should('exist')
   cy.get('cyara-direction-context-selector[formcontrolname=directions]').should('exist')

   // Check outcome,call quality,direction is not there for team monitoring
   cy.get('cyara-outcome-context-selector[formcontrolname=outcomes] input').should('not.exist')
   cy.get('cyara-quality-context-selector[formcontrolname=qualities] input').should('not.exist')
  
   // Filter preset and save button is there
   cy.get('cyara-filter-presets-selector cyara-advanced-select2 kendo-dropdownlist').should('exist')
   cy.get('mat-drawer cyara-button2[type=primary-new]  button').contains('Save')

 
 // Total tabs are 4
 cy.get('kendo-tabstrip ul li').should('have.length', 4)
     
  cy.get('kendo-tabstrip ul li:nth-child(2)').contains('By Tag')
  cy.get('kendo-tabstrip ul li:nth-child(2)').click()
  cy.get('cyara-select2[formcontrolname=tagName]').its.length > 0
 
  cy.get('kendo-tabstrip ul li:nth-child(3)').contains('By Site')
  cy.get('kendo-tabstrip ul li:nth-child(3)').click()
  cy.get('kendo-tabstrip ul li:nth-child(4)').contains('By Agent')
  cy.get('kendo-tabstrip ul li:nth-child(4)').click()
  cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

  ///////
  // Disconnect Reason menu
 cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
 .find('.menu-item[data-title="Monitoring"]').click()
 cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
 .find('.menu-item[data-title="Monitoring"]>ul>li>a[data-title="Disconnect Reason"]').click()
 cy.get('.cyara-livevq-header__title').contains('Disconnect Reason')
 
   // Disconnect Reason team,site,tag and direction list filter should be there
   cy.get('cyara-teams-context-selector[formcontrolname=teams] input').should('exist')
   cy.get('cyara-sites-context-selector[formcontrolname=sites] input').should('exist')
   cy.get('cyara-tags-context-selector[formcontrolname=tags] input').should('exist')
   cy.get(' cyara-select2[formcontrolname=period] select').should('exist')
   cy.get('cyara-direction-context-selector[formcontrolname=directions]').should('exist')

   // Check outcome,call quality,direction is not there for Disconnect Reason
   cy.get('cyara-outcome-context-selector[formcontrolname=outcomes] input').should('not.exist')
   cy.get('cyara-quality-context-selector[formcontrolname=qualities] input').should('not.exist')
  
   // Filter preset and save button is there
   cy.get('cyara-filter-presets-selector cyara-advanced-select2 kendo-dropdownlist').should('exist')
   cy.get('mat-drawer cyara-button2[type=primary-new]  button').contains('Save')

 
 // Total tabs are 4
 cy.get('kendo-tabstrip ul li').should('have.length', 4)
     
  cy.get('kendo-tabstrip ul li:nth-child(2)').contains('By Tag')
  cy.get('kendo-tabstrip ul li:nth-child(2)').click()
  cy.get('cyara-select2[formcontrolname=tagName]').its.length > 0
 
  cy.get('kendo-tabstrip ul li:nth-child(3)').contains('By Site')
  cy.get('kendo-tabstrip ul li:nth-child(3)').click()
  cy.get('kendo-tabstrip ul li:nth-child(4)').contains('By Agent')
  cy.get('kendo-tabstrip ul li:nth-child(4)').click()
  cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

  // Agent Disposition
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Monitoring"]').click()
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Monitoring"]>ul>li>a[data-title="Agent Disposition"]').click()
cy.get('.cyara-livevq-header__title').contains('Agent Disposition')

// Total tabs are 4
cy.get('kendo-tabstrip ul li').should('have.length', 4)

cy.get('kendo-tabstrip ul li:nth-child(3)').contains('By Site')
 cy.get('kendo-tabstrip ul li:nth-child(3)').click()

 cy.get('kendo-tabstrip ul li:nth-child(2)').contains('By Tag')
 cy.get('kendo-tabstrip ul li:nth-child(2)').click()
 cy.get('cyara-select2[formcontrolname=tagName]').its.length > 0

  
  cy.get('kendo-tabstrip ul li:nth-child(4)').contains('By Agent')
  cy.get('kendo-tabstrip ul li:nth-child(4)').click()
  cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

// Agent proximity
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
 .find('.menu-item[data-title="Monitoring"]').click()
 cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
 .find('.menu-item[data-title="Monitoring"]>ul>li>a[data-title="Agent Proximity"]').click()
 cy.get('span.cyara-livevq-header__title').contains('Agent Proximity')
cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

// Agent team,site,tag,outcomes and call quality list filter should be there
cy.get('cyara-teams-context-selector[formcontrolname=teams] input').should('exist')
cy.get('cyara-sites-context-selector[formcontrolname=sites] input').should('exist')
cy.get('cyara-tags-context-selector[formcontrolname=tags] input').should('exist')
cy.get(' cyara-select2[formcontrolname=period] select').should('exist')
cy.get('cyara-outcome-context-selector[formcontrolname=outcomes] input').should('exist')
cy.get('cyara-quality-context-selector[formcontrolname=qualities] input').should('exist')

// direction not there for agent proximity
cy.get('cyara-direction-context-selector[formcontrolname=directions]').should('not.exist')

  // Goto Preferences -> My Team
cy.get('cyara-navbar.hydrated').shadow()
.find('.menu-item[data-title="Preferences"]',{ timeout: 50000 }).click()
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Preferences"]>ul>li>a[data-title="My Team"]').click()
cy.get('span.cyara-livevq-header__title',{ timeout: 50000 }).contains('My Team')

cy.get('cyara-table-filter cyara-input').its.length > 0
cy.get('cyara-button2 button[aria-label="Clear Filter"]').should('have.length', 1)

  /////////////// Goto Analysis Page
        cy.get('cyara-navbar.hydrated',{ timeout: 90000 }).shadow()
         .find('.menu-item[data-title="Analysis"]')
         cy.get('cyara-navbar.hydrated',{ timeout: 40000 }).shadow()
         .find('.menu-item[data-title="Analysis"]').click()
         cy.get('.cyara-livevq-header__title',{ timeout: 80000 }).contains('Analysis')
      
// 7 tabs in analysis page
 cy.get('kendo-tabstrip ul li').should('have.length', 10)
// Check by default is on Agent Analysis TAB
cy.get('cyara-entity-table .table-title').contains('Agents')
// Download Icon
cy.get('cyara-table-control-panel:nth-child(2) cyara-button2:nth-child(1) button',{ timeout: 22000 }).its.length > 0
cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

 // Check All Analysis TABS are there
cy.get('kendo-tabstrip ul li:nth-child(2)').contains('ISP Analysis')
cy.get('kendo-tabstrip ul li:nth-child(3)').contains('Location Analysis')
cy.get('kendo-tabstrip ul li:nth-child(4)').contains('Call Analysis')
cy.get('kendo-tabstrip ul li:nth-child(5)').contains('Network Analysis')
cy.get('kendo-tabstrip ul li:nth-child(6)').contains('Agent Login')
cy.get('kendo-tabstrip ul li:nth-child(7)').contains('Agent Integration')
cy.get('kendo-tabstrip ul li:nth-child(8)').contains('Extension Activation')
cy.get('kendo-tabstrip ul li:nth-child(9)').contains('Extension Initialization')
cy.get('kendo-tabstrip ul li:nth-child(10)').contains('Alerting History')
// analysis page team,site,tag,outcomes call quality and direction list filter should be there
cy.get('cyara-teams-context-selector[formcontrolname=teams] input').should('exist')
cy.get('cyara-sites-context-selector[formcontrolname=sites] input').should('exist')
cy.get('cyara-tags-context-selector[formcontrolname=tags] input').should('exist')
cy.get(' cyara-select2[formcontrolname=period] select').should('exist')
cy.get('cyara-outcome-context-selector[formcontrolname=outcomes] input').should('exist')
cy.get('cyara-quality-context-selector[formcontrolname=qualities] input').should('exist')
cy.get('cyara-direction-context-selector[formcontrolname=directions]').should('exist')

// Goto ISP TAB
cy.get('kendo-tabstrip ul li:nth-child(2)').click()
cy.get('cyara-entity-table .table-title',{ timeout: 10000 }).contains('ISPs')
cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

// Download Icon
cy.get('cyara-table-control-panel:nth-child(2) cyara-button2:nth-child(1) button',{ timeout: 22000 }).its.length > 0

// Network Analysis
cy.get('kendo-tabstrip ul li:nth-child(4)').click()
Cypress.on('uncaught:exception', (err, runnable) => {
  // we expect a 3rd party library error with message 'list not defined'
  // and don't want to fail the test so we return false
  if (err.message.includes('TypeError: Cannot read properties of undefined')) {
    return false
  }
  // we still want to ensure there are no other unexpected
  // errors, so we let them fail the test
})
cy.get('cyara-table-control-panel cyara-button2:nth-child(1) button',{ timeout: 30000 }).its.length > 0
cy.get('cyara-table-control-panel cyara-input').shadow()
.find('input[type=text]').should('exist');
cy.get('cyara-table-control-panel cyara-button2:nth-child(1) button',{ timeout: 30000 }).should('be.visible');
//filter text
cy.get('cyara-table-control-panel cyara-input').shadow()
.find('input[type=text]').should('exist');

// Call Analysis
cy.get('kendo-tabstrip ul li:nth-child(5)').click()
cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

Cypress.on('uncaught:exception', (err, runnable) => {
   // we expect a 3rd party library error with message 'list not defined'
  // and don't want to fail the test so we return false
  if (err.message.includes('TypeError: Cannot read properties of undefined')) {
    return false
  }
  // we still want to ensure there are no other unexpected
  // errors, so we let them fail the test
})


//Cypress.on('uncaught:exception', (err, runnable) => {
// Location Analysis
cy.get('kendo-tabstrip ul li:nth-child(3)').click()
cy.get('cyara-entity-table .table-title').contains('Locations')

// Download Icon
cy.get('cyara-table-control-panel:nth-child(2) cyara-button2:nth-child(1) button',{ timeout: 30000 }).its.length > 0
cy.get('kendo-tabstrip ul li:nth-child(6)').click()
cy.get('cyara-input').shadow()
.find('input[type=text]')
cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

// Agent Login
cy.get('kendo-tabstrip ul li:nth-child(6)').click()
cy.get('kendo-tabstrip ul li:nth-child(6)').contains('Agent Login')
cy.get('cyara-table-control-panel cyara-button2:nth-child(1) button[aria-label="Export to CSV"]',{ timeout: 30000 }).its.length > 0

// Agent login team,site,tag,outcomes and call quality list filter should be there
cy.get('cyara-teams-context-selector[formcontrolname=teams] input').should('exist')
cy.get('cyara-sites-context-selector[formcontrolname=sites] input').should('exist')
cy.get('cyara-tags-context-selector[formcontrolname=tags] input').should('exist')
cy.get('cyara-select2[formcontrolname=period] select').should('exist')
cy.get('cyara-outcome-context-selector[formcontrolname=outcomes] input').should('not.exist')
cy.get('cyara-quality-context-selector[formcontrolname=qualities] input').should('not.exist')
cy.get('cyara-direction-context-selector[formcontrolname=directions]').should('not.exist')

cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

// Agent Integration
cy.get('kendo-tabstrip ul li:nth-child(7)').click()
cy.get('div.mat-drawer-inner-container').should('not.be.visible')

// contains show all check box
cy.get('cyara-checkbox').length > 0
cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

// Extension Activation
cy.get('kendo-tabstrip ul li:nth-child(8)').click()
cy.get('cyara-table-control-panel cyara-button2 button[aria-label="Export to CSV"]').length > 0
cy.get('div.mat-drawer-inner-container').should('not.be.visible')

// Extension Initialization
cy.get('kendo-tabstrip ul li:nth-child(9)').click()
cy.get('cyara-table-control-panel cyara-button2 button[aria-label="Export to CSV"]').length > 0
cy.get('div.mat-drawer-inner-container').should('not.be.visible')

// Alerting History
cy.get('kendo-tabstrip ul li:nth-child(10)').click()
cy.get('cyara-table-control-panel cyara-button2 button[aria-label="Export to CSV"]').length > 0
//cy.get('cyara-use-user-team-context-selector').contains('Use My Team')

cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Overall Trend"]').click()
//if (err.message.includes('TypeError: Cannot read properties of undefined')) {
 // return false
//}
// we still want to ensure there are no other unexpected
// errors, so we let them fail the test
//})
// Overall trends page

cy.get('.cyara-livevq-header__title').contains('Overall Trend')

// Panel Heading Call Outcomes
cy.get('cyara-chart-panel:nth-child(1) span mat-panel-title div span').contains('Call Outcomes')

// Check Manage Agents
cy.get('cyara-navbar.hydrated').shadow()
.find('.menu-item[data-title="Administration"]',{ timeout: 50000 }).click()
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]>ul>li>a[data-title="Manage Agents"]').click()
cy.get('.cyara-livevq-header__title',{ timeout: 50000 }).contains('Manage Agents')

cy.get('kendo-tabstrip ul li').should('have.length', 3)
     
  cy.get('kendo-tabstrip ul li:nth-child(2)').contains('Import / Export')
  cy.get('kendo-tabstrip ul li:nth-child(2)').click()
  cy.get('cyara-import-file-selector cyara-button2 button').contains('Select')
  cy.get('cyara-subheading2 cyara-button2 button').contains('Export Agents')

  cy.get('kendo-tabstrip ul li:nth-child(3)').click()
  
  cy.get('kendo-tabstrip ul li:nth-child(3)').contains('Batch Delete')
   cy.get('cyara-subheading2 h2 ').contains('Upload File')
   cy.get('cyara-import-file-selector cyara-button2 button').contains('Select')

// Check settings
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]').click()
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]>ul>li>a[data-title="Settings"]',{ timeout: 30000 }).click()
cy.get('.cyara-livevq-header__title').contains('Settings')
cy.get('cyara-card2:nth-child(1) cyara-subheading2 h2').contains('MOS Threshold')

// check alerting
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]').click()
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]>ul>li>a[data-title="Alerting"]',{ timeout: 30000 }).click()
cy.get('.cyara-livevq-header__title').contains('Alerting')
cy.get('kendo-tabstrip ul li:nth-child(1)').contains('Notification Settings')
cy.get('kendo-tabstrip ul li:nth-child(2)').contains('Calls')
cy.get('kendo-tabstrip ul li:nth-child(3)').contains('Health Check')
cy.get('kendo-tabstrip ul li:nth-child(4)').contains('Integrations')
cy.get('kendo-tabstrip ul li:nth-child(5)').contains('Trend')

// Check Audit History
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]').click()
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]>ul>li>a[data-title="Audit History"]',{ timeout: 30000 }).click()
cy.get('.cyara-livevq-header__title').contains('Audit History')
cy.get('cyara-audit-history cyara-audit-history-request-filter cyara-button2:nth-child(1) button').contains('Apply')
// Check Report
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Reports"]').click()
cy.get('.cyara-livevq-header__title', { timeout: 30000 }).contains('Reports')
cy.get('cyara-card2 cyara-subheading2', { timeout: 10000 }).contains('Report Details')

// Check Usage
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]').click()
 cy.get('cyara-navbar.hydrated',{ timeout: 60000 }).shadow()
 .find('.menu-item[data-title="Administration"]>ul>li>a[data-title="Usage"]').click()
 cy.get('.cyara-livevq-header__title', { timeout: 30000 }).contains('Usage')

  cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
  .find('.menu-item[data-title="Deep Dive"]').click()
cy.get('cyara-livevq-header .cyara-livevq-header__title', { timeout: 30000 }).contains('Deep Dive')

// Check Data Segregation
cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
.find('.menu-item[data-title="Administration"]').click()
 cy.get('cyara-navbar.hydrated',{ timeout: 60000 }).shadow()
 .find('.menu-item[data-title="Administration"]>ul>li>a[data-title="Data Segregation"]').click()
 cy.get('.cyara-livevq-header__title', { timeout: 30000 }).contains('Data Segregation')

 // Issue with data segregation
 // cy.get('[role=row]:nth-of-type(1) div[col-id=Username].ag-cell-value').its.length > 0

// Check Version
  cy.get('cyara-navbar.hydrated').shadow()
  .find('nav:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > a:nth-child(1) > cyara-icon:nth-child(1)').click()

cy.get('cyara-navbar.hydrated').shadow()
  .find('.tooltip > ul:nth-child(1) > li:nth-child(4) > a').should('have.text',checkFullVersion)
  cy.get('cyara-navbar.hydrated').shadow()
  .find('.tooltip > ul:nth-child(1) > li:nth-child(4) > a').contains(checkVersion)
    // check version in footer
cy.get('cyara-footer2 span:nth-child(2)').contains(checkVersion)  
         
 })

})

