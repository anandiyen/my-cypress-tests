import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { contactpoint } from '../../../support/pageObjects/contactpointPage'
import { errorMessages, uniqueNumber} from '../commonFunctions';
describe('Duplicate Validation Schedule', function () {
    Cypress.on('uncaught:exception', (err, runnable) => {
        return false;
    });

    it('Check Contact Point Duplicate all scenarios on UI', () => {
        const { AddNewContactPoint, NumberInput, NameInput, saveContactPoint } = contactpoint;
        const { gotoContactPointsPage, validationMessage} = pulse360Page;

        cy.CyaraLogin();
        gotoContactPointsPage();
        AddNewContactPoint().click();
        const contactpointNumber = uniqueNumber() + '@cenext';
        NumberInput().clear();
        NumberInput().type(contactpointNumber);
       
        saveContactPoint().click()
        cy.log('Contact Point saved first time')
        validationMessage(10000).should('contain', errorMessages.contactpointadded)

        // add another contact point with same name check for duplicate check
        AddNewContactPoint().click();
        NumberInput().clear();
        NumberInput().type(contactpointNumber);
       
        saveContactPoint().click()
        cy.log('Contant Point duplicate first time')
        validationMessage(10000).should('contain', errorMessages.contactpointduplicate)

        // check schedule duplicate on edit
        NumberInput().clear();
        NumberInput().type(contactpointNumber + "New");
        saveContactPoint().click()
        cy.log('conttact Point saved second time')
        validationMessage(10000).should('contain', errorMessages.contactpointadded)

      //  pulse360Page.rootBreadcrumb().click()
        pulse360Page.search().type(contactpointNumber + "New")
        pulse360Page.gridSearchByColumn("Contact Point Grid", 1, contactpointNumber + "New")
        pulse360Page.gridSearchByColumn("Contact Point Grid", 1, contactpointNumber + "New").click()
        pulse360Page.pageTitle().should('contain', 'Edit Contact Point')
    //    cy.wait(5000)
        cy.log("last contat point", contactpointNumber)
        validationMessage(10000).should('not.exist')
        // this is failing able to save schedule type duplicate on edit->save
        NumberInput().should('be.visible').focus().clear();
      //  cy.get('input[name=contactPointNumberInput]').focus().clear()
     //   NameInput().focus().clear()
        cy.log("last contat point_1", contactpointNumber)
        NumberInput().type(contactpointNumber);
        saveContactPoint().click() 
        cy.log('contact point duplicate second time')
     //   validationMessage(10000).should('contain', "error")
     validationMessage(10000).should('contain', "Could not update contact point because this contact number already exists under the same channel, call flow, and account");
    })
})