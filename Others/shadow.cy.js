import {dashboard} from '../../support/pageObjects/dashboardPage'
describe('Login to portal', function () {
it('shadow', () =>
{
    cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
    Cypress.on('uncaught:exception', (err, runnable) => {
        // returning false here prevents Cypress from
        // failing the test
        dashboard.dashboardPageTitle().should('contain', 'Dashboard')
               return false
      })
       cy.get('cyara-navbar.hydrated').shadow()
       .find('img[role="none"]').click()
       
       cy.get('cyara-navbar.hydrated').shadow()
        .find('.tooltip > ul:nth-child(1) > li:nth-child(2) > a').click({force: true})
    //  var t = Cypress.$("cyara-navbar.hydrated").shadowRoot
  //  cy.get(".tooltip > ul:nth-child(1) > li:nth-child(2) > a",{ includeShadowDom: true }).click()

   //   cy.contains('logout')
 //  cy.get('nav:nth-child(2) > div:nth-child(1) > div:nth-child(2) > ul:nth-child(1) > li:nth-child(1)').click()
}
)
})