/// <reference types="Cypress" />

import teamsPage from '../../support/pageObjects/teamsPage'
import {dashboard} from '../../support/pageObjects/dashboardPage'
import myFunctions from '../../support/functions/commonfunctions'
describe('Check Teams Page', function () {
   
    const teams = new teamsPage()
   // const dashboard= new dashboardPage()
    const uniqueId = `${Math.floor(Math.random() * 10000000000000)}`
    const getunique = new myFunctions()
    const teamName = 'TestTeam' + getunique.getUniqueNumber()
    it('Create New Team', function(){
       cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
       cy.wait(5000)
       Cypress.on('uncaught:exception', (err, runnable) => {
         // returning false here prevents Cypress from
         // failing the test
         dashboard.dashboardPageTitle().should('contain', 'Dashboard')
       //  cy.get('cyara-navbar.hydrated').shadow()
         return false
       })
       cy.wait(15000)
       cy.GotoTeamsPage()
       cy.wait(2000)
       //cy.visit('https://livevq-qa.cyaraportal.com/agent-teams')
       teams.teamPageTitle().contains('Teams')
       teams.teamNameTextBox().type(teamName)
       teams.saveButton().click()
       teams.teamNameSearchTextBox().type(teamName)
       teams.teamNameSearchList().contains(teamName)
       
       // Check duplicate team same case not getting created
       teams.teamNameTextBox().type(teamName)
       teams.saveButton().click()
       teams.teamNameError().contains('The Team name is already being used')
       teams.cancelButton().click()
       
       // check duplicate team different case not getting created
       teams.teamNameTextBox().type(teamName.toUpperCase())
       teams.saveButton().click()
       teams.teamNameError().contains('The Team name is already being used')
       teams.teamNameTextBox().type(teamName)
       teams.saveButton().click()
       teams.teamNameSearchTextBox().type(teamName)
       teams.teamNameSearchList().contains(teamName)
       cy.get('.dx-data-row > td').click()
       teams.teamNameTextBox().clear()
       //Update Team
       teams.teamNameTextBox().type("Updated"+ teamName)
       teams.saveButton().click()
       cy.get('.mdi-filter-remove-outline').click()
       teams.teamNameSearchTextBox().type("Updated" + teamName)
       teams.teamNameSearchList().contains("Updated"+ teamName)
        teams.cancelButton().click()
    //    cy.get('cyara-navbar.hydrated').shadow()
    //    .find('img').click()
       
    //    cy.get('cyara-navbar.hydrated').shadow()
    //     .find('.tooltip > ul:nth-child(1) > li:nth-child(2) > a').click({force: true})
    //  //  cy.LiveVQLogout()
    //    cy.get('.message > div').contains('You are now logged out')
      })
   })
 