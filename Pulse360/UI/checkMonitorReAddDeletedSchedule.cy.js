import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { scheduleType } from '../../../support/pageObjects/scheduleTypePage'
import { monitor } from '../../../support/pageObjects/monitorPage';
import { errorMessages, uniqueName, uniqueNumber, checkTextFieldAllValidations } from '../commonFunctions';
describe('ReAdd Deleted Schedule', function () {
    Cypress.on('uncaught:exception', (err, runnable) => {
        return false;
    });

    it('Check Schedule Duplicate all scenarios on UI', () => {
        const { dialogTitle,pageTitle,gotoMonitorsPage,gotoScheduleTypesPage, validationMessage, dialogConfirm, dialog,gridColumnCheckbox,saveButton,gridSearchByRowID } = pulse360Page;
        const { AddScheduleType, scheduleTypeInput, frequencyInput, scheduleDayTime, Save } = scheduleType;

        cy.CyaraLogin();
        gotoScheduleTypesPage();
        AddScheduleType().click();
        let scheduleName = uniqueName(50);
        scheduleTypeInput().clear();
        scheduleTypeInput().type(scheduleName);
        scheduleDayTime("Sunday", "8:00 AM–8:30 AM").should('exist')
        scheduleDayTime("Monday", "8:00 AM–8:30 AM", { timeout: 10000 }).dblclick()
        dialogConfirm().click()
        scheduleDayTime("Monday", "8:00 AM–8:30 AM").should('exist')
        dialog().should('not.exist')
        Save().click()
        validationMessage(10000).should('contain', errorMessages.scheduleTypeSaved)


        // add Monitor
        gotoMonitorsPage()
        pageTitle().should('contain', 'Monitors')
        monitor.AddMonitor().click()
        pulse360Page.pageTitle().should('contain', 'New Monitor')
        let monitorName;
          monitorName = "Auto" + uniqueName(56);
          monitor.monitorNameInput().type(monitorName)
          monitor.ContactPointsTAB().click()
          gridSearchByRowID("Contact Point Grid").should('exist')
          cy.wait(2000)
          gridSearchByRowID("Contact Point Grid").should('exist')
          gridColumnCheckbox("Contact Point Grid", 2, 1).click()
          monitor.AddToMonitor().click()
          monitor.TotalsInMonitor().should('contain', 'Contact Points in Monitor: 1')
          monitor.TestFlowsTAB().click()
          gridColumnCheckbox("Testcase Grid", 2, 1).should('exist')
          gridColumnCheckbox("Testcase Grid", 2, 1).click()
          monitor.AddToMonitor().click()
          monitor.TotalsInMonitor().should('contain', 'Total Test Flows in Monitor: 1')
          monitor.ScheduleTAB().click()
          cy.get('div.k-content p').should('contain', 'No Schedule yet. Click Add schedule to begin.')
          monitor.AddSchedule().click()
          cy.get('span.k-dropdownlist[aria-label="Schedule Type"] span.k-input-value-text').click()
          cy.log("schedule name in monitor" + scheduleName)
          cy.get('span.k-list-item-text').contains(scheduleName).click()
          cy.get('div.k-multiselect div.k-input-values').click()
          cy.get('li.k-list-item[id$="-0"]',{force: true}).click()
          monitor.ConfirmAddSchedule().click()
          dialog().should('not.exist')
          cy.wait(2000)
          saveButton().click()
          validationMessage(35000).should('contain', 'Monitor saved successfully')
           cy.wait(2000)
          monitor.ScheduleTAB().click()
          cy.wait(2000)
       //   scheduleDayTime("Monday", "8:00 AM–8:30 AM", { timeout: 10000 }).dblclick()
          cy.get('div.k-event-template:nth-child(2)',{force: true}).contains('8:00 AM - 8:30 AM').dblclick({ force: true })
         monitor.EditScheduleDelete().click()
         dialog().should('not.exist')
        monitor. NoScheduleLabel().should('exist')
    
        monitor.AddSchedule().click()
        cy.get('span.k-dropdownlist[aria-label="Schedule Type"] span.k-input-value-text').click()
        cy.log("schedule name in monitor" + scheduleName)
        cy.get('span.k-list-item-text').contains(scheduleName).click()
        cy.get('div.k-multiselect div.k-input-values').click()
        cy.get('li.k-list-item[id$="-0"]',{force: true}).click()
        monitor.ConfirmAddSchedule().click()
        dialog().should('not.exist')
        cy.wait(2000)
        monitor.Save().click()
        validationMessage(35000).should('contain', 'Monitor saved successfully')
    })
})