import {loginInPage} from '../../support/pageObjects/loginPage';
import sitesPage from '../../support/pageObjects/sitesPage'
import menus from '../../support/pageObjects/menus'
import dashboardPage from '../../support/pageObjects/dashboardPage'
import myFunctions from '../../support/functions/commonfunctions'
describe('Sites', () => {
  const logIn = new loginInPage()
  const sites= new sitesPage()
    const dashboard= new dashboardPage()
    const getunique = new myFunctions()
    const siteName = 'SiteTeam' + getunique.getUniqueNumber()
    // ;['mouseover', 'mouseout', 'mouseenter', 'mouseleave'].forEach((event) => {
    //   it('triggers event: ' + event, () => {
    //     // if your app uses jQuery, then we can trigger a jQuery
    //     // event that causes the event callback to fire
    //     cy.get('#with-jquery')
    //       .invoke('trigger', event)
    //       .get('#messages')
    //       .should('contain', 'the event ' + event + 'was fired')
    //   })
    // })

    it('create site: ' , () => {
      cy.LiveVQLogin(Cypress.env("cyOLUser"),Cypress.env("cyPassword"))
      dashboard.dashboardPageTitle().contains('Dashboard')
      cy.GotoSitesPage()
      sites.sitePageTitle().contains('Sites')
      sites.saveButton().should('be.disabled') 
      
      sites.siteNameTextBox().type('  ')
      sites.siteNameError().contains('White spaces only not allowed')
      sites.siteNameTextBox().clear()
      sites.siteNameError().contains('This is a required field')
      sites.siteNameTextBox().type(siteName)

      sites.siteAddressTextBox().type('  ')
      sites.siteAddressError().contains('White spaces only not allowed')
      sites.siteAddressTextBox().clear()
      sites.siteAddressError().contains('This is a required field')
      sites.siteAddressTextBox().type('58 Dunellan St')

      sites.siteCityTextBox().type('  ')
      sites.siteCityError().contains('White spaces only not allowed')
      sites.siteCityTextBox().clear()
      sites.siteCityError().contains('This is a required field')
      sites.siteCityTextBox().type('Greenslopes')

      sites.siteStateTextBox().type('  ')
      sites.siteStateError().contains('White spaces only not allowed')
      sites.siteStateTextBox().clear()
      sites.siteStateError().contains('This is a required field')
      sites.siteStateTextBox().type('QLD')

      sites.sitePostCodeTextBox().type('  ')
      sites.sitePostCodeError().contains('White spaces only not allowed')
      sites.sitePostCodeTextBox().clear()
      sites.sitePostCodeError().contains('This is a required field')
      sites.sitePostCodeTextBox().type('4120')

      sites.siteCountryTextBox().type('  ')
      sites.siteCountryError().contains('White spaces only not allowed')
      sites.siteCountryTextBox().clear()
      sites.siteCountryError().contains('This is a required field')
      sites.siteCountryTextBox().type('Australia')
      sites.saveButton().click()
      sites.siteNameSearchTextBox().type(siteName)
      sites.siteNameSearchList().contains(siteName)
      // .invoke('prop','disabled')
      // .then(state => {

      //   console.log(`button is ${state ? 'disabled' : 'enabled'}`)
      //     })
         
      //    sites.cancelButton()
       //   cy.get('.button-actions > .mat-primary')
      // .invoke('attr','disabled')
      // .then(state => {

      //   console.log(`cancel button is ${state ? 'disabled' : 'enabled'}`)
      //     })
  //     cy
  // .get('input')
  // .invoke('prop', 'checked')
  // .then(state => {

  //   console.log(`checkbox is ${state ? 'checked' : 'not checked'}`)

  // });

      // sites.saveButton().not('[enabled]').should('not.contain', 'Disabled')

      // sites.saveButton().then(function(e1){
      //   const url = e1.prop('color')
      // //  expect(e1).to.have.prop('disabled',true)
      //   cy.log(url)
      // })

      // sites.saveButton().then(($lis) => {
      //   expect($lis).to.be.disabled
      // })
     //(sites.saveButton()).to.have.prop('disabled',true)
     //expect(sites.saveButton()).to.be.disabled
     //.prop('disabled', true)
     //.should('be.disabled') 
       })
  })