/// <reference types="Cypress" />

import teamsPage from '../../support/pageObjects/teamsPage'
import {dashboard} from '../../support/pageObjects/dashboardPage'
import myFunctions from '../../support/functions/commonfunctions'
describe('Login to portal', function () {
   // const logIn = new loginInPage()
    const uniqueId = `${Math.floor(Math.random() * 10000000000000)}`
    const teamName = 'TestTeam' + uniqueId
    it('Login', function(){
        // cy.visit(Cypress.env('cyURLVQ'))
        // cy.visit('https://livevq-dev.cyaraportal.com')
        //  logIn.usernameTextBox().type("OperationLead.user")
        //  logIn.passwordTextBox().type("Password@123")
        // logIn.loginButton();
        // cy.get('.float-left').should('contains','Dashboard')
        //cy.get('div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').contains(' Call Status ')
        cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
        dashboard.dashboardPageTitle().should('contain', 'Dashboard')
        cy.get('div.panel-row-draggable:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').should('contain.text', 'Call Status')
       cy.get('div.panel-row-draggable:nth-child(2) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').should('contain.text', 'MOS score')
       cy.get('div.panel-row-draggable:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').should('contain.text', 'ISP')
       cy.get('div.panel-row-draggable:nth-child(4) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').should('contain.text', 'Geo Locations')
       cy.get('div.panel-row-draggable:nth-child(5) > div:nth-child(1) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2)').should('contain.text', 'Active Agents')
   //    cy.get('div:nth-child(2)>div>div.ng-star-inserted>div>div:nth-child(2)>div>div:nth-child(1)>div').should('exist')
   //    cy.get('div:nth-child(2)>div>div.ng-star-inserted>div>div:nth-child(2)>div>div:nth-child(1)>div').click({force: true})
//cy.get('div:nth-child(1)>div>div.ng-star-inserted>div>div:nth-child(2)>div>div:nth-child(1)>:nth-child(1)')

cy.get("div:nth-child(1)>div>div.ng-star-inserted>div>div:nth-child(2)>div>div:nth-child(1)>:nth-child(1)").then($link => {
  if ($link.is(':visible')){
    cy.get('div:nth-child(1)>div>div.ng-star-inserted>div>div:nth-child(2)>div>div:nth-child(1)>:nth-child(1)').click({force: true})
    //you get here only if button is visible
  }
  // else {

  // }
})
       //cy.get(':nth-child(1) > div > div.ng-star-inserted > div > div:nth-child(1) > dx-pie-chart > svg').click()
       //cy.get(':nth-child(2) > div > div.ng-star-inserted > div > div:nth-child(1) > dx-pie-chart > svg').click()
        //  cy.get(':nth-child(1) > .dropdown-toggle').click()
      //  cy.get(':nth-child(3) > .dropdown-item').click()
      //  cy.get('.float-left').contains('Teams')
      
      //  cy.get('#mat-input-1').type(teamName)
      //  cy.get('.button-actions > .mat-primary > .mat-button-wrapper').click()
      //  cy.get(':nth-child(1) > .mat-form-field > .mat-form-field-wrapper > .mat-form-field-flex > .mat-form-field-infix').type(teamName)
      //  cy.get('.dx-data-row > td').contains(teamName)
      //   console.info('TeamNameBefore' + teamName)
      //   cy.get('#mat-input-1').type(teamName)
      //   cy.get('.button-actions > .mat-primary > .mat-button-wrapper').click()
      //   cy.get('.alert').contains('One or more validation errors occurred.')
      //   cy.get('.error-class').contains('The Team name is already being used')
      //   // Click Cancel
      //   cy.get('.button-actions > :nth-child(2) > .mat-button-wrapper').click()
      //   cy.get('#mat-input-1').type(teamName.toUpperCase())
      //   // Click Save
      //   cy.get('.button-actions > .mat-primary > .mat-button-wrapper').click()
      //   cy.get('.alert').contains('One or more validation errors occurred.')
      //   cy.get('.error-class').contains('The Team name is already being used')
      //    // Click Cancel
      //    cy.get('.button-actions > :nth-child(2) > .mat-button-wrapper').click()

    })
    it.skip('Check duplicate team name', function(){
      console.info('TeamNameAfter' + teamName)
      cy.get('#mat-input-1').type(teamName)
      cy.get('.button-actions > .mat-primary > .mat-button-wrapper').click()
    //  cy.get('.alert').contains('One or more validation errors occurred.')
     // cy.get('.error-class').contains('The Team name is already being used')

    })
})