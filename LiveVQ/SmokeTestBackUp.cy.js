import {dashboard} from '../../support/pageObjects/dashboardPage'
describe('Login to portal', function () {
it('Check Menus', () =>
{
    cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
    const checkFullVersion = "Version: 2.1.0 (22.4.0.1720)"
    const checkVersion = "2.1.0 (22.4.0.1720)"
   // Staging
//   cy.LiveVQLoginStaging()
// cy.visit('https://localhost:5000');
//  cy.get("#Username").type("admin")
//  cy.get("#Password").type("password",{log:false})
//  cy.get("#loginButton").click()
// Training
//cy.LiveVQLoginTraining();
//  cy.visit('https://livevq-ustr.cyaraportal.com');
//  cy.get("#Username").type("qa.tester")
//   cy.get("#Password").type("QAtester_tr@123",{log:false})
//   cy.get("#loginButton").click()
// Training
//cy.visit('https://hancock-usp.cyaraportal.com/');
//cy.LiveVQLoginProdHancock()
//cy.visit('https://vodafone-nz-si.cyaraportal.com/');
//cy.visit('https://nab-qa.cyaraportal.com/')
//cy.visit('https://nab.cyaraportal.com/')
//cy.LiveVQLoginProd()

// cy.get("#Username").type("gruffalo.tester")
// cy.get("#Password").type("Password@123!",{log:false})
// cy.get("#loginButton").click()
// cy.LiveVQLoginQABusinessExec('businessexecutive.user','Password@123')
   
    //  cy.wait(25000)
   // cy.get('#mat-select-value-3').contains('Last')
   // cy.get('#mat-select-value-5').contains('day')
   // cy.GotoManagePage()
  //    cy.wait(2000)
  
   
       
       cy.get('cyara-navbar.hydrated',{ timeout: 90000 }).shadow()
       cy.get('.live-feedback.ng-star-inserted').should('be.visible')
       cy.get('.cyara-livevq-header__title').should('contain', 'Team Monitoring')
        cy.get('cyara-navbar.hydrated',{ timeout: 90000 }).shadow()
         .find('.menu-item[data-title="AnalysisTopMenu"]')
         cy.get('cyara-navbar.hydrated',{ timeout: 30000 }).shadow()
         .find('.menu-item[data-title="AnalysisTopMenu"]').click()
         cy.get('.cyara-livevq-header__title').contains('Analysis')
      
         // Check All Analysis TABS are there
       cy.get('cyara-tab:nth-child(1)').contains('Agent Analysis')
       cy.get('cyara-tab:nth-child(2)').contains('ISP Analysis')
       cy.get('cyara-tab:nth-child(3)').contains('Location Analysis')
       cy.get('cyara-tab:nth-child(4)').contains('Call Analysis')
       cy.get('cyara-tab:nth-child(5)').contains('Network Analysis')
       cy.get('cyara-tab:nth-child(6)').contains('Agent Login')
     
// Check Location Analysis Menu
// cy.get('cyara-navbar.hydrated').shadow()
// .find('.menu-item[data-title="AnalysisTopMenu"]').click()
// cy.get('cyara-navbar.hydrated').shadow()
// .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisLocation"]').click()
cy.get('cyara-tab:nth-child(1)').contains('Agent Analysis')
// Check by default is on Agent Analysis TAB
cy.get('cyara-livevq-analysis-filter-list > div > div:nth-child(1) > div').contains('Agents')
cy.get('cyara-button:nth-child(3) > cyara-icon:nth-child(1)').shadow()
.find('[data-icon=download]').its.length > 0

cy.get('cyara-tab:nth-child(2)').contains('ISP Analysis')

cy.get('cyara-tab:nth-child(3)').contains('Location Analysis')
cy.get('cyara-tab:nth-child(4)').contains('Call Analysis')
cy.get('cyara-tab:nth-child(5)').contains('Network Analysis')
cy.get('cyara-tab:nth-child(6)').contains('Agent Logins')

cy.get('cyara-tab:nth-child(2)').click()
cy.get('cyara-livevq-analysis-filter-list > div > div:nth-child(1) > div').contains('ISPs')
cy.get('cyara-button:nth-child(3) > cyara-icon:nth-child(1)').shadow()
.find('[data-icon=download]').its.length > 0

// Location Analysis
cy.get('cyara-tab:nth-child(3)').click()
cy.get('cyara-livevq-analysis-filter-list > div > div:nth-child(1) > div').contains('Locations')

cy.get('cyara-button:nth-child(3) > cyara-icon:nth-child(1)').shadow()
 .find('[data-icon=download]').its.length > 0

// Network Analysis
cy.get('cyara-tab:nth-child(4)').click()
// cy.get('cyara-button:nth-child(3) > cyara-icon:nth-child(1)').shadow()
// .find('[data-icon=download]').should('be.visible')
// cy.get('dx-chart > svg > g:nth-child(11) > g:nth-child(1) > path:nth-child(1)').should('be.visible')

// Call Analysis
cy.get('cyara-tab:nth-child(5)').click()
//cy.get('dx-chart > svg > g:nth-child(11) > g:nth-child(1) > path:nth-child(1)').should('be.visible')

// check textbox there in agent login screen
cy.get('cyara-tab:nth-child(6)').click()
cy.get('cyara-input').shadow()
.find('input[type=text]')
// check download button is there in agent login



//input.ng-pristine
// cy.get('.cyara-livevq-header__title').contains('Location Analysis')

//        // Check Network Analysis Menu
//        cy.get('cyara-navbar.hydrated').shadow()
//        .find('.menu-item[data-title="AnalysisTopMenu"]').click()
//        cy.get('cyara-navbar.hydrated').shadow()
//        .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisNetwork"]').click()

//        cy.get('.cyara-livevq-header__title').contains('Network Analysis')

   
//          // Check Agent Analysis Menu
//          cy.get('cyara-navbar.hydrated').shadow()
//          .find('.menu-item[data-title="AnalysisTopMenu"]').click()
//          cy.get('cyara-navbar.hydrated').shadow()
//          .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisAgent"]').click()
  
//          cy.get('.cyara-livevq-header__title').contains('Agent Analysis')
//        //  cy.wait(2000);
//           // Check ISP Analysis Menu
//           cy.get('cyara-navbar.hydrated').shadow()
//           .find('.menu-item[data-title="AnalysisTopMenu"]').click()
//           cy.get('cyara-navbar.hydrated').shadow()
//           .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisIsp"]').click()
   
//           cy.get('.cyara-livevq-header__title').contains('ISP Analysis')

//            // Check Dashboard Menu
//            cy.get('cyara-navbar.hydrated').shadow()
//            .find('.menu-item[data-title="AnalysisTopMenu"]').click()
//            cy.get('cyara-navbar.hydrated').shadow()
//              .find('.menu-item[data-title="DimensionDashboard"]').click()
        
//            cy.get('.cyara-livevq-header__title').contains('Overall Trend')
//           cy.wait(2000)
//           //  cy.get('div.panel-row-draggable:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('Call Outcomes')
//           //  cy.get('div.panel-row-draggable:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('Voice Quality')
//           //  cy.get('div.panel-row-draggable:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('ISP Failures')
//           //  cy.get('div.panel-row-draggable:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('Location Failures')
//           //  cy.get('div.panel-row-draggable:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('Agent Failures')
//            // Check Overall trends panels 5
//              cy.get('div:nth-of-type(2) > .h-100 mat-expansion-panel-header').contains('Call Outcomes')
//              cy.get('#mat-expansion-panel-header-6').contains('Voice Quality')
//              cy.get('div:nth-of-type(3) > .h-100 mat-expansion-panel-header').contains('ISP Failures')
//              cy.get('div:nth-of-type(4) > .h-100 mat-expansion-panel-header').contains('Location Failures')
//              cy.get('div:nth-of-type(5) > .h-100 mat-expansion-panel-header').contains('Agent Failures')

 
//           // Check Environment Analysis Menu
//          cy.get('cyara-navbar.hydrated').shadow()
//          .find('.menu-item[data-title="AnalysisTopMenu"]').click()
//          cy.get('cyara-navbar.hydrated').shadow()
//          .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisEnvironment"]').click()
//              cy.get('.cyara-livevq-header__title').contains('Agent Logins')

           cy.get('cyara-navbar.hydrated').shadow()
           .find('nav:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > a:nth-child(1) > cyara-icon:nth-child(1)').click()
     //      .find('nav:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > a:nth-child(1) > cyara-icon:nth-child(1)').click
           cy.get('cyara-navbar.hydrated').shadow()
           .find('.tooltip > ul:nth-child(1) > li:nth-child(3) > a').contains(checkVersion)
           
           cy.get('cyara-navbar.hydrated').shadow()
           .find('.tooltip > ul:nth-child(1) > li:nth-child(3) > a').should('have.text',checkFullVersion)
   

          
 })
})
