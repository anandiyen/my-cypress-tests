
import sitesPage from '../../support/pageObjects/sitesPage'
import {dashboard} from '../../support/pageObjects/dashboardPage'
import myFunctions from '../../support/functions/commonfunctions'
describe('Sites', () => {
    
    const sites= new sitesPage()
    const getunique = new myFunctions()
    const siteName = 'SiteTeam' + getunique.getUniqueNumber()

    it('Create Site:' , () => {
      cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
      // dashboard.dashboardPageTitle().should('contain', 'Dashboard')
      // cy.GotoSitesPage()
      Cypress.on('uncaught:exception', (err, runnable) => {
        // returning false here prevents Cypress from
        // failing the test
        dashboard.dashboardPageTitle().should('contain', 'Dashboard')
      //  cy.get('cyara-navbar.hydrated').shadow()
        return false
      })
     // cy.visit('https://livevq-qa.cyaraportal.com/agent-sites')
     cy.GotoSitesPage()
      cy.wait(2000)
      sites.sitePageTitle().contains('Sites')
      sites.saveButton().should('be.disabled') 
       sites.siteNameTextBox().as('enterSiteName');
       sites.siteNameError().as('errorSiteName');
       sites.siteAddressTextBox().as('enterSiteAddress');
       sites.siteAddressError().as('errorSiteAddress');
       sites.siteCityTextBox().as('enterSiteCity');
       sites.siteCityError().as('errorSiteCity');
       sites.siteStateTextBox().as('enterSiteState');
       sites.siteStateError().as('errorSiteState');
       sites.siteCountryTextBox().as('enterSiteCountry');
       sites.siteCountryError().as('errorSiteCountry');
       sites.sitePostCodeTextBox().as('enterSitePostCode');
       sites.sitePostCodeError().as('errorSitePostCode');

     checkValidations('@enterSiteName','@errorSiteName',siteName)
     checkValidations('@enterSiteAddress','@errorSiteAddress','58 Dunellan St')
     checkValidations('@enterSiteCity','@errorSiteCity','Greenslopes')
     checkValidations('@enterSiteState','@errorSiteState','QLD')
     checkValidations('@enterSitePostCode','@errorSitePostCode','4120')
     checkValidations('@enterSiteCountry','@errorSiteCountry','Australia')
     sites.saveButton().click()
     sites.siteNameSearchTextBox().type(siteName)
     sites.siteNameSearchList().contains(siteName)


     
    //  sites.siteNameTextBox()
    //  .then(html => {
    //   enterSiteName = Cypress.$(html)
    //   enterSiteName().type('test')
    //  })
    //  sites.siteNameError()
    //  .then(html => {
    //    siteNameError = Cypress.$(html)
      
    //  })
   // cy.get('@enterSiteName').type(' ');
    //cy.get('@errorSiteName').contains('White spaces only not allowed')
     

     // const enterSiteName = Cypress.$(sites.siteNameTextBox())
      // const siteNameError = Cypress.$(sites.siteNameError())
     
      
      // cy.get('@enterSiteName').type('  ')
      // cy.get('@errorSiteName').contains('White spaces only not allowed')
      // sites.siteNameTextBox().clear()
      // sites.siteNameError().contains('This is a required field')
      // sites.siteNameTextBox().type(siteName)

      // sites.siteAddressTextBox().type('  ')
      // sites.siteAddressError().contains('White spaces only not allowed')
      // sites.siteAddressTextBox().clear()
      // sites.siteAddressError().contains('This is a required field')
      // sites.siteAddressTextBox().type('58 Dunellan St')

      // sites.siteCityTextBox().type('  ')
      // sites.siteCityError().contains('White spaces only not allowed')
      // sites.siteCityTextBox().clear()
      // sites.siteCityError().contains('This is a required field')
      // sites.siteCityTextBox().type('Greenslopes')

      // sites.siteStateTextBox().type('  ')
      // sites.siteStateError().contains('White spaces only not allowed')
      // sites.siteStateTextBox().clear()
      // sites.siteStateError().contains('This is a required field')
      // sites.siteStateTextBox().type('QLD')

      // sites.sitePostCodeTextBox().type('  ')
      // sites.sitePostCodeError().contains('White spaces only not allowed')
      // sites.sitePostCodeTextBox().clear()
      // sites.sitePostCodeError().contains('This is a required field')
      // sites.sitePostCodeTextBox().type('4120')

      // sites.siteCountryTextBox().type('  ')
      // sites.siteCountryError().contains('White spaces only not allowed')
      // sites.siteCountryTextBox().clear()
      // sites.siteCountryError().contains('This is a required field')
      // sites.siteCountryTextBox().type('Australia')
      // sites.saveButton().click()
      // sites.siteNameSearchTextBox().type(siteName)
      // sites.siteNameSearchList().contains(siteName)
      
       })

       function checkValidations(locators,locatorerrorMessage,value) {
        cy.get(locators).type('  ')
        cy.get(locatorerrorMessage).contains('White spaces only not allowed')
        // locatorerrorMessage.contains('White spaces only not allowed')
         cy.get(locators).clear()
         cy.get(locatorerrorMessage).contains('This is a required field')
         cy.get(locators).type(value)
     }
  })