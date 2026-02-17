
import { contactpoint } from '../../../support/pageObjects/contactpointPage';
import { pulse360Page } from '../../../support/pageObjects/pulse360Page';
import { scheduleType } from '../../../support/pageObjects/scheduleTypePage';
import { maintenancescheduleType } from '../../../support/pageObjects/maintenancescheduleTypePage';
//import { uniqueName, uniqueNumber } from "../../../Pulse360/commonFunctions";
import {errorMessages,uniqueName, uniqueNumber} from '../../Pulse360/commonFunctions';
import { monitor } from '../../../support/pageObjects/monitorPage';
describe('CreateScheduleContactMonitor', function () {
  let scheduleName;
  let contactName;
  let contactpointNumber;
  let maintenancescheduleName;
  let accountID = 9796;
  let p360URL ="https://phoenix.cyara-qa.com/cyara-app/"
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
	  
   // const portalURL = `https://phoenix.cyara-qa.com/cyarawebportal/` + accountID + '/home';
   cy.CyaraLogin();
  
	})
  it('Create Update Contact Point', () => {
  
    //pulse360Page.gotoContactPointsPage()
    // goto contact point page
   // cy.visit(p360URL + accountID + '/contact-point')
    cy.visit(p360URL + accountID + '/contact-point');
    pulse360Page.pageTitle().should('contain', 'Contact Points')
    contactpoint.AddNewContactPoint().click();
    pulse360Page.pageTitle().should('contain', 'Add New Contact Point')
    contactpointNumber = uniqueNumber() + '@cenext';
    contactName = uniqueName(50);
    contactpoint.NumberInput().type(contactpointNumber)
    contactpoint.NameInput().type(contactName)
    contactpoint.saveContactPoint().click()
    pulse360Page.validationMessage(15000).should('contain', 'Contact point added')
    pulse360Page.search().type(contactpointNumber)
    contactpoint.gridContactPoint(1,2).should('contain', contactpointNumber)
    contactpoint.gridContactPointByColumn(1,contactpointNumber)
    pulse360Page.gridSearchByColumn("Contact Point Grid", 1, contactpointNumber)
    })

  it('Create Update Schedule', () => {
  //  cy.CyaraLogin();
   // pulse360Page.gotoScheduleTypesPage()
    cy.visit(p360URL + accountID + '/schedule-type');
    pulse360Page.pageTitle().should('contain', 'Schedule Types')
    scheduleType.AddScheduleType().click()
    pulse360Page.cardTitle().should('contain', 'Schedule Type Details')
    scheduleName = "Auto" + uniqueName(56);
    scheduleType.scheduleTypeInput().type(scheduleName)
    scheduleType.frequencyInput().clear()
    scheduleType.frequencyInput().type(30)
    scheduleType.scheduleDayTime("Sunday", "8:00 AM–8:30 AM").dblclick()
    pulse360Page.dialogConfirm().click()
    pulse360Page.dialog().should('not.exist')
    pulse360Page.saveButton().click()
    pulse360Page.validationMessage(10000).should('contain', 'Schedule Type saved successfully')
    cy.log("schedule name outside" + scheduleName)
    pulse360Page.rootBreadcrumb().click()
    pulse360Page.search().type(scheduleName)
    pulse360Page.gridSearchByColumn("Schedule Type Grid", 1, scheduleName)
    pulse360Page.gridSearchByColumn("Schedule Type Grid", 2, '30 minutes')
    pulse360Page.gridSearchByColumn("Schedule Type Grid", 1, scheduleName).click()
    pulse360Page.pageTitle().should('contain', 'Edit Schedule Type')
    scheduleType.scheduleTypeInput().type("Updated")
    scheduleType.frequencyInput().clear()
    scheduleType.frequencyInput().type(1440)
    scheduleType.frequencyInput().should('have.value', '1440');
    scheduleType.scheduleDayTime("Sunday", "8:00 AM–8:30 AM").should('exist')
    scheduleType.scheduleDayTime("Monday", "8:00 AM–8:30 AM",{ timeout: 10000 }).dblclick()
    pulse360Page.dialogConfirm().click()
    pulse360Page.dialog().should('not.exist')    
    scheduleType.Save().click()
    pulse360Page.validationMessage(10000).should('contain', 'Schedule Type saved successfully')
    scheduleType.frequencyInput().should('have.value', '1440');
    scheduleType.scheduleDayTime("Sunday", "8:00 AM–8:30 AM").should('exist')
    scheduleType.scheduleDayTime("Monday", "8:00 AM–8:30 AM").should('exist')
    pulse360Page.rootBreadcrumb().click()
    pulse360Page.search().type(scheduleName)
    pulse360Page.gridSearchByColumn("Schedule Type Grid", 1, "Updated")
    pulse360Page.gridSearchByColumn("Schedule Type Grid", 2, '1440 minutes')
   })

   // Create update maintenance schedule
     it('Create Update Maintenance Schedule', () => {
  //  cy.CyaraLogin();
    //pulse360Page.gotoMaintenanceScheduleTypesPage()
    cy.visit(p360URL + accountID + '/schedule-type/maintenance');
    pulse360Page.pageTitle().should('contain', 'Maintenance Schedule Types')
     maintenancescheduleType.AddMaintenanceScheduleType().click()
  
    pulse360Page.cardTitle().should('contain', 'Maintenance Schedule Type Details')
    maintenancescheduleName = "Auto" + uniqueName(25);
    maintenancescheduleType.maintenancescheduleTypeNameInput().type(maintenancescheduleName)
    maintenancescheduleType.Next().click()
    //div.k-scheduler-body .k-scheduler-cell div[aria-label$="9:30 AM"]
    maintenancescheduleType.maintenancescheduleDayTime("9:30 AM").dblclick()
    pulse360Page.dialogConfirm().click()
    pulse360Page.dialog().should('not.exist')
   pulse360Page.saveButton().click()
    pulse360Page.validationMessage(10000).should('contain', 'Maintenance Schedule Type saved successfully')
    cy.log("maintenance schedule name outside" + maintenancescheduleName)
    pulse360Page.rootBreadcrumb().click()
    pulse360Page.search().type(maintenancescheduleName)
    pulse360Page.gridSearchByColumn("Maintenance Schedule Type Grid", 1, maintenancescheduleName)
    
    pulse360Page.gridSearchByColumn("Maintenance Schedule Type Grid", 1, maintenancescheduleName).click()
    pulse360Page.pageTitle().should('contain', 'Edit Maintenance Schedule Type')
  
    maintenancescheduleType.maintenancescheduleTypeNameInput().clear()
    
    maintenancescheduleType.maintenancescheduleTypeNameInput().type("Updated" + maintenancescheduleName)
    
    maintenancescheduleType.Next().click()
    maintenancescheduleType.maintenancescheduleDayTimeCheck("(9:00 AM").should('exist')
    maintenancescheduleType.maintenancescheduleDayTime("10:30 AM",{ timeout: 10000 }).dblclick()
    pulse360Page.dialogConfirm().click()
    pulse360Page.dialog().should('not.exist')    
    maintenancescheduleType.Save().click()
    pulse360Page.validationMessage(10000).should('contain', 'Maintenance Schedule Type saved successfully')
    
    maintenancescheduleType.maintenancescheduleDayTimeCheck("(9:00 AM").should('exist')
    maintenancescheduleType.maintenancescheduleDayTimeCheck("(10:00 AM").should('exist')
    pulse360Page.rootBreadcrumb().click()
     cy.wait(5000)
    pulse360Page.search().type(maintenancescheduleName)
    //cy.wait(10000)
    pulse360Page.refresh()
    pulse360Page.gridSearchByColumn("Maintenance Schedule Type Grid", 1, "Updated")
    })

  // Create Monitor 
  it('Create Monitor', () => {
 //   cy.CyaraLogin();
  //  cy.get('h1[role=heading]', { timeout: 50000 }).should('contain', 'Home')
    //cy.get('span[data-nav-menu-name="BuildMenu"]').click()
    //cy.get('[data-nav-menu-name="MonitorLibrary"]').click()
   // pulse360Page.gotoMonitorsPage()
    cy.visit(p360URL + accountID + '/monitor');
    pulse360Page.pageTitle().should('contain', 'Monitors')
    //cy.get('.k-appbar-top div.k-appbar-section button[role=button]', { timeout: 15000 }).should('contain', 'Add Monitor')
    monitor.AddMonitor().click()
    pulse360Page.pageTitle().should('contain', 'New Monitor')
    // click new monitor
    //cy.get('.k-appbar-top div.k-appbar-section button[role=button]').click()
    //cy.get('div.k-appbar .k-appbar-section h1', { timeout: 12000 }).should('contain', 'New Monitor')
    let monitorName;
    monitorName = "Auto" + uniqueName(56);
    //cy.get('input[name=monitorName]').type(monitorName)
    monitor.monitorNameInput().type(monitorName)

    //cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Contact Points"]').click()
    monitor.ContactPointsTAB().click()
    // check atleast one contact point exists
    //cy.get('[aria-label="Contact Point Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]', { timeout: 25000 }).should('exist')
    pulse360Page.gridSearchByRowID("Contact Point Grid").should('exist')
    cy.log("Contact point number in monitor" + contactpointNumber)
   // cy.get('.c-grid-top-header .k-textbox input').type(contactpointNumber)
   pulse360Page.search().type(contactpointNumber)
   pulse360Page.gridSearchByColumn("Contact Point Grid", 2 ,contactpointNumber)
    //cy.get('[aria-label="Contact Point Grid"] .k-grid-container [role=rowgroup] [aria-colindex="2"]').contains(contactpointNumber)
    cy.wait(2000)
    monitor.monitorgridCheckbox().click()
   // cy.get('[aria-label="Contact Point Grid"] .k-grid-container [role=rowgroup] input[type=checkbox]', { timeout: 25000 }).click()

    // click add to monitor for contact point
    //cy.get('.c-grid-top-header span button[role=button]').click()
    monitor.AddToMonitor().click()
    monitor.TotalsInMonitor().should('contain', 'Contact Points in Monitor: 1')
    //cy.get('div.k-stack-layout [role="tabpanel"] div.k-stack-layout div.k-stack-layout div').should('contain', 'Contact Points in Monitor: 1')

    // Check Carrier
    monitor.CarriersTAB().click()
    //cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Carriers"]').click()
    //cy.get('[aria-label="Carrier Grid"] .k-grid-container [role=rowgroup] [aria-rowindex="2"] [aria-colindex="1"]').should("exist")
    pulse360Page.gridSearchByRowID("Carrier Grid").should('exist')
    monitor.TestFlowsTAB().click()
    //cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Test Flows"]').click()
    pulse360Page.gridColumnCheckbox("Testcase Grid", 2, 1).should('exist')
    pulse360Page.gridColumnCheckbox("Testcase Grid", 2, 1).click()
    monitor.AddToMonitor().click()
    monitor.TotalsInMonitor().should('contain', 'Total Test Flows in Monitor: 1')
    //cy.get('[aria-label="Testcase Grid"] .k-grid-container [role=rowgroup] [aria-rowindex="2"] [aria-colindex="1"] input[type=checkbox]').click()
   // cy.get('.c-grid-top-header span button[role=button]').click()
   // cy.get('div.k-stack-layout [role="tabpanel"] div.k-stack-layout div.k-stack-layout div').should('contain', 'Total Test Flows in Monitor: 1')

    // schedule
    monitor.ScheduleTAB().click()
    //cy.get('.k-tabstrip .k-tabstrip-items[role=tablist] span button[aria-label="Schedule"]').click()
    // check schedule text
    cy.get('div.k-content p').should('contain', 'No Schedule yet. Click Add schedule to begin.')
    monitor.AddSchedule().click()
    //cy.get('div.k-content button span.k-button-text').should('contain', 'Add Schedule') 
    //cy.get('div.k-content button span.k-button-text').should('contain', 'Add Schedule')
    
    //cy.get('div.k-window.k-dialog').should('exist')   
    //cy.get('div.k-content button span.k-button-text').click()
    //cy.get('div.k-window.k-dialog .k-stack-layout button[type=submit]').click()

    // select schedue type
    cy.get('span.k-dropdownlist[aria-label="Schedule Type"] span.k-input-value-text').click()
    cy.log("schedule name in monitor" + scheduleName)
    cy.get('span.k-list-item-text').contains(scheduleName).click()
    cy.get('div.k-multiselect div.k-input-values').click()
    cy.get('li.k-list-item[id$="-0"]',{force: true}).click()
    monitor.ConfirmAddSchedule().click()
    pulse360Page.dialog().should('not.exist')
     cy.get('.k-scheduler-layout .k-scheduler-group .k-scheduler-row div.k-scheduler-cell div').should('contain', 'Sunday')
  
    //cy.get('div.k-window.k-dialog').should('not.exist')
   // cy.get('button[type=submit]').click();
    //cy.get('k-window k-dialog').should('not.exist')
    monitor.MaintenanceTAB().click()
     maintenancescheduleType.maintenancescheduleTypeDropdown().click()
    maintenancescheduleType.maintenancescheduleTypeSelect().contains(maintenancescheduleName).click()
    cy.wait(2000)
    pulse360Page.saveButton().click()
    pulse360Page.validationMessage(35000).should('contain', 'Monitor saved successfully')
    pulse360Page.rootBreadcrumb().click()
   // cy.get('.k-breadcrumb #monitor-breadcrumb').click()
    //cy.then(() => {cy.log("MonName:" + monitorName)})
    //cy.then(() => {
      pulse360Page.gridSearchByColumn("Rules Grid", 1, monitorName)
   // cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]', { timeout: 12000 }).contains(monitorName)
    pulse360Page.search().type(monitorName)
    //cy.get('.c-grid-top-header .k-textbox input').type(monitorName)
  //  cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]', { timeout: 12000 }).should('contain', monitorName)
  pulse360Page.gridSearchByColumn("Rules Grid", 1, monitorName)
  pulse360Page.gridSearchByColumn("Rules Grid", 1, monitorName).click()
   // cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]', { timeout: 12000 }).contains(monitorName).click()
    pulse360Page.pageTitle().should('contain', 'Edit Monitor')
   //cy.get('div.k-appbar .k-appbar-section h1', { timeout: 12000 }).should('contain', 'Edit Monitor')
   monitor.monitorNameInput().type("Updated")
   // cy.get('input[name=monitorName]').type("Updated")
    //pulse360Page.saveButton().click()
    monitor.Save().click()
    pulse360Page.validationMessage(35000).should('contain', 'Monitor saved successfully')
    //cy.get('.k-breadcrumb #monitor-breadcrumb').click()
    pulse360Page.rootBreadcrumb().click()
    pulse360Page.search().type(monitorName)
   pulse360Page.gridSearchByColumn("Rules Grid", 1, "Updated")
   pulse360Page.gridColumnSwitchONOFF("Rules Grid", 2, 2).should('have.attr', 'aria-checked', 'false')
   pulse360Page.gridColumnSwitchONOFF("Rules Grid", 2, 2).click()
   pulse360Page.validationMessage(15000).should('contain',errorMessages.monitorStart)
    pulse360Page.gridColumnSwitchONOFF("Rules Grid", 2, 2).should('have.attr', 'aria-checked', 'true')
    pulse360Page.validationMessage(25000).should('contain',errorMessages.monitorStarted)
    cy.wait(5000) // wait some time for monitor to run
    pulse360Page.gridColumnSwitchONOFF("Rules Grid", 2, 2).click()
    pulse360Page.validationMessage(20000).should('contain',errorMessages.monitorStop)
     pulse360Page.gridColumnSwitchONOFF("Rules Grid", 2, 2).should('have.attr', 'aria-checked', 'false')
   // cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]', { timeout: 12000 }).should('contain', monitorName + "Updated")
   // cy.get('[aria-label="Rules Grid"] .k-grid-container [role=rowgroup] span[role=switch]').should('have.attr', 'aria-checked', 'false');
  })

})
