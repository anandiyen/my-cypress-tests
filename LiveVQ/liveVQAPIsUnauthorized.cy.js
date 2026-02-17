/// <reference types="Cypress" />
//import "cypress-localstorage-commands";
import dashboardPage from '../../support/pageObjects/dashboardPage'
//import loginInPage from '../../support/pageObjects/loginPage';
describe("LiveVQAPIUnauthorizedTests", () => {
    //const logIn = new loginInPage()
    let cookie
    const dashboard= new dashboardPage()
    
     beforeEach(() => {
        cy.LiveVQLogin("nooperationrole.user","Password@123")
     //   dashboard.dashboardPageTitle().should('contain', 'Dashboard')
        cy.getCookie('.AspNetCore.Cookies')
          .should('exist')
          .then((c) => {
         
          cookie = c
          const getcookiesValue=cookie.value
          console.log(getcookiesValue)
            })
          
     });
    //  beforeEach(() => {
    //    cy.setCookie('.AspNetCore.Cookies',cookie.value)
    //    cy.setCookie('.AspNetCore.CookiesC2',cookie.value)
    //    cy.setCookie('.AspNetCore.CookiesC1',cookie.value)
    //    Cypress.Cookies.preserveOnce(cookie)
    //    })


     it('GetTeamsUnauthorized', () => {
        cy.request({
            method: 'GET',
            url: 'https://livevq-qa.cyaraportal.com/api/teams/get-all',
            failOnStatusCode: false
          })
        .then((response) => {
        console.log(response)
             expect(response.headers).has.property('content-type', 'text/html; charset=utf-8');
             expect(response.status).to.eq(200)
             expect(response.statusText).to.eq("OK")
       })
     
    })
    it('GetSitesUnauthorized', () => {
        cy.request({
            method: 'GET',
            url: 'https://livevq-qa.cyaraportal.com/api/sites/get-all',
            failOnStatusCode: false
          })
       .then((response) => {
        console.log(response)
             expect(response.headers).has.property('content-type', 'text/html; charset=utf-8');
             expect(response.status).to.eq(200)
             expect(response.statusText).to.eq("OK")
        })
     
       })

       it('GetAgentsUnauthorized', () => {
        cy.request({
            method: 'GET',
            url: 'https://livevq-qa.cyaraportal.com/api/teams/teams-agents',
            failOnStatusCode: false
          })
        .then((response) => {
            console.log(response)
            expect(response.headers).has.property('content-type', 'text/html; charset=utf-8');
            expect(response.status).to.eq(200)
            expect(response.statusText).to.eq("OK")
                 })
 
         })
  });