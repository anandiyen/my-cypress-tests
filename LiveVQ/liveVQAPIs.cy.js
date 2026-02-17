/// <reference types="Cypress" />
//import "cypress-localstorage-commands";
import dashboardPage from '../../support/pageObjects/dashboardPage'
//import loginInPage from '../../support/pageObjects/loginPage';
describe("LiveVQAPITests", () => {
    //const logIn = new loginInPage()
    let cookie
    const dashboard= new dashboardPage()
    
     before(() => {
        cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
     //   dashboard.dashboardPageTitle().should('contain', 'Dashboard')
        Cypress.on('uncaught:exception', (err, runnable) => {
          // returning false here prevents Cypress from
          // failing the test
          dashboard.dashboardPageTitle().should('contain', 'Dashboard')
        //  cy.get('cyara-navbar.hydrated').shadow()
          return false
        })
        cy.getCookie('.AspNetCore.Cookies')
          .should('exist')
          .then((c) => {
         
          cookie = c
          const getcookiesValue=cookie.value
          console.log(getcookiesValue)
            })
             
     });
     beforeEach(() => {
       cy.setCookie('.AspNetCore.Cookies',cookie.value)
       Cypress.Cookies.preserveOnce(cookie)
        Cypress.Cookies.defaults({
         preserve: ".AspNetCore.Cookies"
      })
    })


     it('GetTeams', () => {
      cy.request('https://livevq-qa.cyaraportal.com/api/teams/get-all')
        .then((response) => {
        console.log(response)
             expect(response.headers).has.property('content-type', 'application/json; charset=utf-8');
             expect(response.status).to.eq(200)
     })
     
    })
    it('GetSites', () => {
      cy.request('https://qa.resolveax.cyara.com/api/sites/get-all')
        .then((response) => {
        console.log(response)
             expect(response.headers).has.property('content-type', 'application/json; charset=utf-8');
             expect(response.status).to.eq(200)
           })
     
       })

       it('GetAgents', () => {
        cy.request('https://livevq-qa.cyaraportal.com/api/teams/teams-agents')
          .then((response) => {
          console.log(response)
               expect(response.headers).has.property('content-type', 'application/json; charset=utf-8');
               expect(response.status).to.eq(200)
             })

           
 
         })
         it.skip('Logout', () => {
          cy.request('https://livevq-qa.cyaraportal.com/user/logout')
            .then((response) => {
            console.log(response)
                // expect(response.headers).has.property('content-type', 'application/json; charset=utf-8');
                 expect(response.status).to.eq(405)
               })
              })
  });