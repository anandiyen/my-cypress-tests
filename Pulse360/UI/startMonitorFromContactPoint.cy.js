import { contactpoint } from '../../../support/pageObjects/contactpointPage';
import { pulse360Page } from '../../../support/pageObjects/pulse360Page';
import { errorMessages, uniqueName, uniqueNumber } from '../../Pulse360/commonFunctions';
import { monitor } from '../../../support/pageObjects/monitorPage';
describe('CreateScheduleContactMonitor', function () {
  let scheduleName;
  let contactName;
  let contactpointNumber;
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
  before(() => {
    Cypress.on('fail', (error, runnable) => {
      cy.log('An error occurred:', error.message);
      throw error;
    });
  });
  beforeEach(() => {
    cy.CyaraLogin();
    cy.visit('https://phoenix.cyara-qa.com/cyara-app/9832/home');
  })
  it('Start Monitor from contact point', () => {
    const { gridSearchByColumn, validationMessage, dialogText, dialog, dialogConfirm, dialogTitle, gridColumnKebabMenuDropdown, gridColumnKebabMenu, saveButton, cancelButton, Breadcrumb, pageTitle, cardTitle, gridPageViewPageSizeLabel, gotoContactPointsPage, gotoMonitorsPage, appbarAccountName, rootBreadcrumb, AccountTime, searchLabel, search, refresh, gridColumnHeader } = pulse360Page;
    const { gridContactPoint, gridContactPointByColumn, importContactPoints, toggleButtonMenu, scanForContactPoints, labelVoice, labelTags, labelTimezone, labelChannel, Country, Location, Carrier, Timezone, Tags, AddNewContactPoint, NumberInput, NameInput, saveContactPoint, labelName, labelNumber, labelCountry, labelLocation, labelCarrier } = contactpoint;
    const { monitorNameInput, AddMonitor } = monitor;
    gotoContactPointsPage()
    AddNewContactPoint().click();
    pageTitle().should('contain', 'Add New Contact Point')
    contactpointNumber = uniqueNumber() + '@cenext';
    contactName = uniqueName(50);
    NumberInput().type(contactpointNumber)
    NameInput().type(contactName)
    saveContactPoint().click()
    validationMessage(15000).should('contain', 'Contact point added')
    search().type(contactpointNumber)
    gridContactPoint(1, 2).should('contain', contactpointNumber)
    gridContactPointByColumn(1, contactpointNumber)
    gridSearchByColumn("Contact Point Grid", 1, contactpointNumber)
    gridColumnKebabMenu("Contact Point Grid", 2, 8).click()
    gridColumnKebabMenuDropdown("Start Monitoring").click()
    dialog().should('exist')
    dialogText().contains("The process you are about to start might take several minutes to complete. Are you sure you want to proceed?")
    dialogConfirm().click()
    dialogText().contains("Creating monitor, this may take a few minutes...")
    dialog().should("not.exist")
    validationMessage(25000).should('contain', 'Monitor started')
    gridSearchByColumn("Contact Point Grid", 2, "Voice")
    gridSearchByColumn("Contact Point Grid", 7, "Monitored")
    gridColumnKebabMenu("Contact Point Grid", 2, 8).click()
    gridColumnKebabMenuDropdown("Start Monitoring").should('not.exist')
    gotoMonitorsPage();
    search().type(contactpointNumber)

    //   gridContactPointByColumn(2,"Voice")
    //   gridContactPointByColumn(7,"Monitored")
  })
})