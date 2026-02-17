import { contactpoint } from '../../../support/pageObjects/contactpointPage'
import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { scheduleType } from '../../../support/pageObjects/scheduleTypePage'
import { monitor } from '../../../support/pageObjects/monitorPage';
import { errorMessages, uniqueName, uniqueNumber,checkValueGreaterThanAllowed } from '../../Pulse360/commonFunctions';
describe('All Field Validations', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });

  it('All Pulse360 Screen Field Validations', () => {
    const { AddNewContactPoint, NumberInput, NameInput, saveContactPoint } = contactpoint;
    const { gotoContactPointsPage, gotoScheduleTypesPage, gotoMonitorsPage, saveButton, validationMessage, dialogConfirm, dialog } = pulse360Page;
    const { monitorNameInput, AddMonitor } = monitor;
    const { AddScheduleType, scheduleTypeInput, frequencyInput, scheduleDayTime, Save } = scheduleType;
    function checkContactPointValidations(contactNumber = '', contactName = '') {
      if (contactNumber) {
        NumberInput().clear();
        NumberInput().type(contactNumber);
      } else {
        NumberInput().clear();
      }

      NameInput().clear();
      if (contactName) {
        NameInput().type(contactName);
      }
      saveContactPoint().click();
    }

    // function for schedule type validations
    function checkScheduleTypeValidations(scheduleName = '', frequency = 1) {
      if (scheduleName) {
        scheduleTypeInput().clear();
        scheduleTypeInput().type(scheduleName);
      } else {
        scheduleTypeInput().clear();
      }

      frequencyInput().clear();
      frequencyInput().type(frequency);
      Save().click();
    }

    // function for schedule type validations
    function checkMonitorValidations(monitorName = '') {
      if (monitorName) {
        monitorNameInput().clear();
        monitorNameInput().type(monitorName);
      } else {
        monitorNameInput().clear();
      }
      saveButton().click();
    }
    cy.CyaraLogin();
    gotoContactPointsPage();
    let contactpointNumber = uniqueNumber() + '@cenext';
    
    AddNewContactPoint().click();
    checkContactPointValidations()
    validationMessage().should('contain', errorMessages.contactnumberrequiredField)
    checkContactPointValidations('abcd')
    validationMessage().should('contain', errorMessages.contactpointaddingerror)
    checkContactPointValidations('<>/[]}{#$%^&*()')
    validationMessage().should('contain', errorMessages.contactpointaddingerror)
    checkContactPointValidations('1-999-123-4567@voip-provider.example.net', '<>')
    validationMessage().should('contain', errorMessages.errorXSS)
    checkContactPointValidations('1-999-123-4567@voip-provider.example.net', '&#')
    validationMessage().should('contain', errorMessages.errorXSS)
    let contactPointName = uniqueName(101);
    checkContactPointValidations('1-999-123-4567@voip-provider.example.net', contactPointName)
    validationMessage().should('contain', errorMessages.contactpointRange)
    contactPointName = uniqueName(100);
    checkContactPointValidations(contactpointNumber, contactPointName)
    validationMessage().should('contain', errorMessages.contactpointadded)

    // add another contact point with same name duplicate contact number
    AddNewContactPoint().click();
    checkContactPointValidations(contactpointNumber, contactPointName)
    validationMessage().should('contain', errorMessages.contactpointaddingerror)

    // Schedule Type
    gotoScheduleTypesPage();
    AddScheduleType().click();
    checkScheduleTypeValidations()
    validationMessage().should('contain', errorMessages.scheudleTypeNamerequired)
    checkScheduleTypeValidations('<>')
    validationMessage().should('contain', errorMessages.errorXSS)
    checkScheduleTypeValidations('&#')
    validationMessage().should('contain', errorMessages.errorXSS)
    let scheduleName = uniqueName(129);
    checkScheduleTypeValidations(scheduleName)
    validationMessage().should('contain', errorMessages.scheduleTypeRange)
    scheduleName = uniqueName(128);
    checkScheduleTypeValidations(scheduleName, 1441)
    validationMessage().should('contain', errorMessages.frequencyRange)
    checkScheduleTypeValidations(scheduleName, 0)
    validationMessage().should('contain', errorMessages.frequencyRange)
    checkScheduleTypeValidations(scheduleName, 30)
    validationMessage().should('contain', errorMessages.schedulecalendarRequired)
    scheduleDayTime("Sunday", "8:00 AM–8:30 AM").should('exist')
    scheduleDayTime("Monday", "8:00 AM–8:30 AM", { timeout: 10000 }).dblclick()
    dialogConfirm().click()
    dialog().should('not.exist')
    Save().click()
    validationMessage(10000).should('contain', errorMessages.scheduleTypeSaved)
    
    // add another schedule type with same name check for duplicate schedule type
    gotoScheduleTypesPage();
    AddScheduleType().click();
    checkScheduleTypeValidations(scheduleName, 30)
    scheduleDayTime("Monday", "8:00 AM–8:30 AM", { timeout: 10000 }).dblclick()
    dialogConfirm().click()
    dialog().should('not.exist')
    Save().click()
    validationMessage(10000).should('contain', errorMessages.scheduleTypeDuplicate)

    // Monitor
    let monitorName = uniqueName(257);
    gotoMonitorsPage();
    AddMonitor().click();
    checkMonitorValidations()
    validationMessage().should('contain', errorMessages.monitorRequired)
    checkMonitorValidations(monitorName)
    validationMessage().should('contain', errorMessages.monitorNameRange)
    checkMonitorValidations('<>')
    validationMessage().should('contain', errorMessages.errorXSS)
    checkMonitorValidations('&#')
    validationMessage().should('contain', errorMessages.errorXSS)
    monitorName = uniqueName(255);
    checkMonitorValidations(monitorName)
    validationMessage().should('contain', errorMessages.monitorcontactpointRequired)

  })
})