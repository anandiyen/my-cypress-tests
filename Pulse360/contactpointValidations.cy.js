import {dashboard} from '../../support/pageObjects/dashboardPage'
import {contactpoint} from '../../support/pageObjects/contactpointPage'
import {pulse360Page} from '../../support/pageObjects/pulse360Page'
describe('Contact Point Validations', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
 
it('Check Contact Point Validations', () => {
  
   cy.CyaraLogin();
   cy.Pulse360GotoContactPoints();
 
// Check contact points page  
 // check column headers
    cy.get('.k-grid [role="columnheader"] span.k-column-title').should('contain', 'Contact')
    cy.get('.k-grid [role="columnheader"] span.k-column-title').should('contain', 'Channel')
    cy.get('.k-grid [role="columnheader"] span.k-column-title').should('contain', 'Country')
    cy.get('.k-grid [role="columnheader"] span.k-column-title').should('contain', 'Incident trendline')
    cy.get('.k-grid [role="columnheader"] span.k-column-title').should('contain', 'Uptime last 30 days')
    cy.get('.k-grid [role="columnheader"] span.k-column-title').should('contain', 'Tags')
    cy.get('.k-grid [role="columnheader"] span.k-column-title').should('contain', 'Monitoring')
    pulse360Page.refresh().should('exist')
    pulse360Page.search().should('exist')
    pulse360Page.gridPageDisplayText().should('exist')
    // Atleast one contact point should be present in the grid
    cy.get('[aria-label="Contact Point Grid"] .k-grid-container [role=rowgroup] [data-grid-row-index="0"] button[title="Other Actions"]',{ timeout: 12000 }).click()
   // cy.get('span.k-link.k-menu-link',{ timeout: 12000 }).click()
    cy.get('span.k-link.k-menu-link',{ timeout: 12000 }).contains('Start Monitoring').should('exist')
    cy.get('span.k-link.k-menu-link').contains('Delete').should('exist')
    // create new contact point validations
   cy.get('span button[type=button][aria-haspopup="true"]').click()
   //contactpoint.contactpointPageTitle().should('contain','Contact Point Details')
   pulse360Page.pageTitle().should('contain','Add New Contact Point')
   pulse360Page.saveButton().click()
   pulse360Page.validationMessage().should('contain', 'Number/SIP URI Required')
   
   contactpoint.NumberInput().type('abcd')
   pulse360Page.saveButton().contains('Save').click()
   pulse360Page.validationMessage().should('contain', 'Contact point adding error')
   contactpoint.NumberInput().clear()
   
   contactpoint.NumberInput().type('<>/[]}{#$%^&*()')
   pulse360Page.saveButton().click()
   pulse360Page.validationMessage().should('contain', 'Contact point adding error')
   contactpoint.NumberInput().clear()

   contactpoint.NumberInput().type('1-999-123-4567@voip-provider.example.net')
   
    let contactName;
    cy.generateRandomString(101).then((str) => {
      contactName = str;
      contactpoint.NameInput().type(contactName)
    });
  
   pulse360Page.saveButton().click()
   pulse360Page.validationMessage().should('contain', 'Contact point name cannot exceed 100 characters')
   contactpoint.Country().click()
   
     let countryTotal;
      //cy.get('.k-list-content ul li').its('length').then(val => {
        pulse360Page.DropdownSelectedValue().its('length').then(val => {
        countryTotal = val
      }).then(() => {
      cy.log('Total Countries: ' + countryTotal);
      // total countries 244
      expect(countryTotal).to.equal(244)
    });
    pulse360Page.DropdownSelectedValue().contains('Argentina').click()
  //  cy.get('.k-list-content ul li span.k-list-item-text').contains('Argentina').click()
 // location
 contactpoint.Location().click()
   
     let locationTotal;
     pulse360Page.DropdownSelectedValue().its('length').then(val => {
        locationTotal = val
      }).then(() => {
      cy.log('Total Location for seleted country: ' + locationTotal);
      // total countries 244
      expect(locationTotal).to.equal(1)
    });
    pulse360Page.DropdownSelectedValue().contains('Buenos Aires').click()
 
    contactpoint.Carrier().click()
    pulse360Page.DropdownSelectedValue().contains('iPlan - Fixed Line').click()
 
    contactpoint.Timezone().click()
    pulse360Page.DropdownSelectedValue().contains('(UTC-03:00) Argentina - Buenos Aires').click()

 // confirm selected values
 contactpoint.Country().contains('Argentina').should('exist')
 contactpoint.Location().contains('Buenos Aires').should('exist')
 contactpoint.Carrier().contains('iPlan - Fixed Line').should('exist')
 contactpoint.Timezone().contains('(UTC-03:00) Argentina - Buenos Aires').should('exist')

 cy.get('.k-multiselect input[role=combobox]').click()
  cy.get('.k-multiselect input[role=combobox]').type('<>')
  cy.get('.k-animation-container .k-popup div .k-list-item span.k-svg-icon.k-svg-i-plus').click()
  pulse360Page.validationMessage().should('contain', 'Tag can only have alphanumeric characters, single or double colon, and hyphens')

});
});