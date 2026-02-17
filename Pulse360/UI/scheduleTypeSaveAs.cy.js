import { scheduleType } from '../../../support/pageObjects/scheduleTypePage'
import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { errorMessages, uniqueName} from '../commonFunctions';


describe('Schedule SaveAS and delete both schedules', function () {
    Cypress.on('uncaught:exception', (err, runnable) => {
        return false;
    });

    it('Check Schedule Save As ', () => {
        const { AddScheduleType, scheduleTypeInput, frequencyInput, scheduleDayTime, Save, toggleButtonMenu, SaveAs } = scheduleType;
        const { gotoScheduleTypesPage, validationMessage, dialogConfirm, dialog, pageTitle,gridPageDisplayText,search,rootBreadcrumb,gridSearchByColumn,gridColumnKebabMenuDropdown,gridColumnKebabMenu} = pulse360Page;
        cy.CyaraLogin();
        gotoScheduleTypesPage();
        AddScheduleType().click();
        let scheduleTypeName = "AutoSchedule" + uniqueName(30);
        scheduleTypeInput().clear().type(scheduleTypeName);
        frequencyInput().clear().type(1);
        scheduleDayTime("Sunday", "8:00 AM–8:30 AM").should('exist')
        scheduleDayTime("Monday", "8:00 AM–8:30 AM", { timeout: 10000 }).dblclick()
        dialogConfirm().click()
        dialog().should('not.exist')
        Save().click()
        validationMessage(30000).should('contain', errorMessages.scheduleTypeSaved)
        validationMessage(30000).should('not.exist')
        pageTitle().should('contain', 'Edit Schedule Type')
        cy.log("after save " + scheduleTypeName)
       // cy.wait(2000)
        toggleButtonMenu().click()
        SaveAs().click()
         dialogConfirm().should('exist').click()
         validationMessage(30000).should('contain', errorMessages.scheduleTypeSaved)
        pageTitle().should('contain', 'Copy of')
        rootBreadcrumb().click()
        search().type(scheduleTypeName)
        cy.log("before delete ie search: " + scheduleTypeName)
       // cy.wait(2000);
        gridPageDisplayText().should('contain', 'Displaying 1-2 of 2')
        gridSearchByColumn("Schedule Type Grid", 1, scheduleTypeName)
        gridColumnKebabMenu("Schedule Type Grid", 2, 3).click()
        gridColumnKebabMenuDropdown('Delete').click()
        dialog().should('exist')
        validationMessage(30000).should('contain', 'Schedule Type deleted')
        gridPageDisplayText().should('contain', 'Displaying 1-1 of 1')
     
        // delete copy of schedule type
        gridColumnKebabMenu("Schedule Type Grid", 2, 3).click()
        gridColumnKebabMenuDropdown('Delete').click()
        dialog().should('exist')
        validationMessage(30000).should('contain', 'Schedule Type deleted')
        gridPageDisplayText().should('contain', 'No items found')
        
    })
})