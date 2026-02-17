import {dashboard} from '../../support/pageObjects/dashboardPage'
describe('Login to portal', function () {
  
it('Check Menus', () =>
{
    cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
    const checkFullVersion = "Version: 1.0 (21.6.0.195)"
    const checkVersion = "1.0 (21.6.0.195)"
   // Staging
 //  cy.LiveVQLoginStaging()
// cy.visit('https://vodafone-nz.cyaraportal.com/');
// cy.get("#Username").type("gruffalo.tester")
// cy.get("#Password").type("Password@123!",{log:false})
// cy.get("#loginButton").click()
// cy.LiveVQLoginQABusinessExec('businessexecutive.user','Password@123')
   Cypress.on('uncaught:exception', (err, runnable) => {
        // returning false here prevents Cypress from
        // failing the test
        cy.wait(10000)
        dashboard.dashboardPageTitle().should('contain', 'Team Monitoring')
         return false
      })
    //  cy.wait(25000)
   // cy.get('#mat-select-value-3').contains('Last')
   // cy.get('#mat-select-value-5').contains('day')
      cy.GotoManagePage()
  //    cy.wait(2000)
       cy.get('cyara-navbar.hydrated',{ timeout: 20000 }).shadow()
       .find('.menu-item[data-title="AnalysisTopMenu"]').click()
       cy.get('cyara-navbar.hydrated').shadow()
       .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisCall"]').click()

       cy.get('.cyara-livevq-header__title').contains('Call Analysis')
     
// Check Location Analysis Menu
cy.get('cyara-navbar.hydrated').shadow()
.find('.menu-item[data-title="AnalysisTopMenu"]').click()
cy.get('cyara-navbar.hydrated').shadow()
.find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisLocation"]').click()

cy.get('.cyara-livevq-header__title').contains('Location Analysis')

       // Check Network Analysis Menu
       cy.get('cyara-navbar.hydrated').shadow()
       .find('.menu-item[data-title="AnalysisTopMenu"]').click()
       cy.get('cyara-navbar.hydrated').shadow()
       .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisNetwork"]').click()

       cy.get('.cyara-livevq-header__title').contains('Network Analysis')

   
         // Check Agent Analysis Menu
         cy.get('cyara-navbar.hydrated').shadow()
         .find('.menu-item[data-title="AnalysisTopMenu"]').click()
         cy.get('cyara-navbar.hydrated').shadow()
         .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisAgent"]').click()
  
         cy.get('.cyara-livevq-header__title').contains('Agent Analysis')
       //  cy.wait(2000);
          // Check ISP Analysis Menu
          cy.get('cyara-navbar.hydrated').shadow()
          .find('.menu-item[data-title="AnalysisTopMenu"]').click()
          cy.get('cyara-navbar.hydrated').shadow()
          .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisIsp"]').click()
   
          cy.get('.cyara-livevq-header__title').contains('ISP Analysis')

           // Check Dashboard Menu
          //  cy.get('cyara-navbar.hydrated').shadow()
          //  .find('.menu-item[data-title="AnalysisTopMenu"]').click()
           cy.get('cyara-navbar.hydrated').shadow()
             .find('.menu-item[data-title="DimensionDashboard"]').click()
        
           cy.get('.cyara-livevq-header__title').contains('Overall Trend')
          cy.wait(2000)
          //  cy.get('div:nth-of-type(1) > .panel-row > .panel-row-controls > .panel-row-drag-area > .ng-star-inserted.panel-row-vertical-title').contains('Call Outcomes')
          //  cy.get('div:nth-of-type(2) > .panel-row > .panel-row-controls > .panel-row-drag-area > .ng-star-inserted.panel-row-vertical-title').contains('Voice Quality')
          //  cy.get('div:nth-of-type(5) > .panel-row > .panel-row-controls > .panel-row-drag-area > .ng-star-inserted.panel-row-vertical-title').contains('Agent Failures')
          //  cy.get('div:nth-of-type(3) > .panel-row > .panel-row-controls > .panel-row-drag-area > .ng-star-inserted.panel-row-vertical-title').contains('ISP Failures')
          //  cy.get('div:nth-of-type(4) > .panel-row > .panel-row-controls > .panel-row-drag-area > .ng-star-inserted.panel-row-vertical-title').contains('Location Failures')
           cy.get('div.panel-row-draggable:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('Call Outcomes')
           cy.get('div.panel-row-draggable:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('Voice Quality')
           cy.get('div.panel-row-draggable:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('ISP Failures')
           cy.get('div.panel-row-draggable:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('Location Failures')
           cy.get('div.panel-row-draggable:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains('Agent Failures')
                 // Check Environment Analysis Menu
         cy.get('cyara-navbar.hydrated').shadow()
         .find('.menu-item[data-title="AnalysisTopMenu"]').click()
         cy.get('cyara-navbar.hydrated').shadow()
         .find('.menu-item[data-title="AnalysisTopMenu"]>ul>li>a[data-title="DimensionAnalysisEnvironment"]').click()
             cy.get('.cyara-livevq-header__title').contains('Agent Logins')

           cy.get('cyara-navbar.hydrated').shadow()
           //.find('img[role="none"]').click
           .find('nav:nth-child(1) > div:nth-child(1) > div:nth-child(4) > div:nth-child(1) > a:nth-child(1) > cyara-icon:nth-child(1)').click
           cy.get('cyara-navbar.hydrated').shadow()
           .find('.tooltip > ul:nth-child(1) > li:nth-child(3) > a').contains(checkVersion)
           
           cy.get('cyara-navbar.hydrated').shadow()
           .find('.tooltip > ul:nth-child(1) > li:nth-child(3) > a').should('have.text',checkFullVersion)
           

          
 })
})
