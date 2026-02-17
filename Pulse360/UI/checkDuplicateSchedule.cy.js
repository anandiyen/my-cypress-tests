import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { scheduleType } from '../../../support/pageObjects/scheduleTypePage'
import { errorMessages, uniqueName, uniqueNumber, checkTextFieldAllValidations } from '../commonFunctions';
describe('Duplicate Validation Schedule', function () {
    Cypress.on('uncaught:exception', (err, runnable) => {
        return false;
    });

    it('Check Schedule Duplicate all scenarios on UI', () => {
        const { gotoScheduleTypesPage, validationMessage, dialogConfirm, dialog } = pulse360Page;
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
        cy.wait(2000)
        Save().click()
        cy.log('Schedule save first time')
        validationMessage(10000).should('contain', errorMessages.scheduleTypeSaved)

        // add another schedule type with same name check for duplicate schedule type
        gotoScheduleTypesPage();
        AddScheduleType().click();
        scheduleTypeInput().clear();
        scheduleTypeInput().type(scheduleName);
        scheduleDayTime("Monday", "8:00 AM–8:30 AM", { timeout: 10000 }).dblclick()
        dialogConfirm().click()
        dialog().should('not.exist')
        cy.wait(2000)
        Save().click()
        cy.log('Schedule duplicate first time')
        validationMessage(10000).should('contain', errorMessages.scheduleTypeDuplicate)

        // check schedule duplicate on edit
        scheduleTypeInput().clear()
        scheduleTypeInput().type(scheduleName + "New");
         Save().click()
        cy.log('Schedule saved second time')
        validationMessage(10000).should('contain', errorMessages.scheduleTypeSaved)
        pulse360Page.rootBreadcrumb().click()
        pulse360Page.search().type(scheduleName + "New")
        pulse360Page.gridSearchByColumn("Schedule Type Grid", 1, scheduleName + "New")
        pulse360Page.gridSearchByColumn("Schedule Type Grid", 1, scheduleName + "New").click()
        pulse360Page.pageTitle().should('contain', 'Edit Schedule Type')

        // this is failing due to validation message
        scheduleTypeInput().clear()
        scheduleTypeInput().type(scheduleName);
        Save().click()
        cy.log("Below line will fail on edit->save duplicate")
        cy.log('Schedule duplicate second time')
        validationMessage(10000).should('contain', errorMessages.scheduleTypeDuplicate)

    })
})