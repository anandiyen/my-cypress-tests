import { errorMessages, uniqueName, uniqueNumber,checkTextFieldAllValidations} from '../Pulse360/commonFunctions';
import { contactpoint } from '../../support/pageObjects/contactpointPage'
import { pulse360Page } from '../../support/pageObjects/pulse360Page'

describe('Dynamic String Test with Alias', () => {

  let contactName;

it.skip('Generate contact name', () => {
  cy.generateRandomString(120).then((str) => {
    contactName = str;
    cy.log('Generated:', contactName);
    Cypress.env('monName', "Auto" + contactName);
  });
  cy.then(() => {
    cy.log('Using contact name:', contactName);
  
    expect(contactName).to.have.length(120);
  });
  cy.log("getting env var:",Cypress.env('monName'));
});
it('Check various functions', () => {
  const { AddNewContactPoint, NumberInput, NameInput, saveContactPoint } = contactpoint;
  const { gotoContactPointsPage, gotoScheduleTypesPage, gotoMonitorsPage, saveButton, validationMessage, dialogConfirm, dialog } = pulse360Page;
  
cy.CyaraLogin();
    gotoContactPointsPage();
    let contactpointNumber = uniqueNumber() + '@cenext';
     let contactPointName = uniqueName(101);
    AddNewContactPoint().click();
    contactpoint.NumberInput().type('1-995-123-4567@voip-provider.example.net');
    //checkValueMaxLimit('#name',contactPointName,100,'string')
   // checkValueMaxLimitwithValidationMessage('#name',contactPointName,100,'string')
   /* validateTextField({
    fieldTextBox: NameInput(),
      value:contactPointName,
      maxLength: 100,
      pattern: '/^[a-zA-Z0-9]+$/',
      validationMessageSelector: 'div[role=alert]',
      expectedMessagePart: 'Contact point name cannot exceed 100 characters',
      selectorSave: 'button[role=button]',
      shouldPass: false,
    });  */

   
     /*  validateTextFieldByPageObJect({
      field: contactpoint.NumberInput,
      value: '',
      required: true,
      errorField : pulse360Page.validationMessage,
      expectedMessagePart: 'Number/SIP URI Required',
      saveButton: contactpoint.saveContactPoint,
      shouldPass: false,
    });  */

    /* validateTextFieldByPageObJect({
      fieldTextbox: NumberInput,
      value: '',
      required: true,
      validationField : validationMessage,
      validationMessage: 'Number/SIP URI Required',
      saveButton: saveContactPoint,
      shouldPass: false,
    }); 
    contactpoint.NumberInput().type('1-995-123-4567@voip-provider.example.net');
    validateTextFieldByPageObJect({
      fieldTextbox: NameInput,
  value: contactPointName,
  required: true,
  maxLength: 100,
  pattern: /^[a-zA-Z0-9]+$/,
  validationField:validationMessage,
  validationMessage: 'Contact point name cannot exceed 100 characters',
  shouldPass: false,
  saveButton: saveContactPoint,
    });  */
    checkTextFieldAllValidations({
      fieldTextbox: NumberInput,
      value: '',
      required: true,
      shouldPass: false,
      fieldvalidationMessage: validationMessage,
      validationMessage: 'Number/SIP URI Required',
      saveButton: saveContactPoint
    });

    checkTextFieldAllValidations({
      fieldTextbox: 'input[name=contactPointNumberInput]',
      value: '',
      required: true,
      shouldPass: false,
      fieldvalidationMessage: 'div[role=alert]',
      validationMessage: 'Number/SIP URI Required',
      saveButton: 'button[role=button]'
    });
})

})