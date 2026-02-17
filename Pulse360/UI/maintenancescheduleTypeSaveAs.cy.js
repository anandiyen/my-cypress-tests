import { maintenancescheduleType } from '../../../support/pageObjects/maintenancescheduleTypePage';
import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { errorMessages, uniqueName } from '../commonFunctions';


describe('Schedule SaveAS and delete both schedules', function () {
    Cypress.on('uncaught:exception', (err, runnable) => {
        return false;
    });

    it('Check Schedule Save As ', () => {
        const { AddMaintenanceScheduleType, maintenancescheduleTypeNameInput, maintenancescheduleDayTime, Save, toggleButtonMenu, SaveAs } = maintenancescheduleType;
        const { saveButton,gotoMaintenanceScheduleTypesPage, validationMessage, dialogConfirm, dialog, pageTitle, gridPageDisplayText, search, rootBreadcrumb, gridSearchByColumn, gridColumnKebabMenuDropdown, gridColumnKebabMenu } = pulse360Page;
        let accountID = 9796;
        let p360URL = "https://phoenix.cyara-qa.com/cyara-app/" + accountID + "/"
        cy.CyaraLogin();
        cy.visit(p360URL + "schedule-type/maintenance")
        cy.get('div.c-header-strip', { timeout: 15000 }).should('contain', 'Maintenance Schedule Types')

       // gotoMaintenanceScheduleTypesPage(p360URL);
        AddMaintenanceScheduleType().click();
        let maintenancescheduleName = "AutoMaintenanceSchedule" + uniqueName(25);
        pulse360Page.cardTitle().should('contain', 'Maintenance Schedule Type Details')
        maintenancescheduleName = "Auto" + uniqueName(25);
        maintenancescheduleType.maintenancescheduleTypeNameInput().type(maintenancescheduleName)
        maintenancescheduleType.Next().click()
        maintenancescheduleType.maintenancescheduleDayTime("9:30 AM").dblclick()
        pulse360Page.dialogConfirm().click()
        pulse360Page.dialog().should('not.exist')
        saveButton().click()
        validationMessage(30000).should('contain', errorMessages.maintenancescheduleTypeSaved)
        validationMessage(30000).should('not.exist')
        pageTitle().should('contain', 'Edit Maintenance Schedule Type')
        cy.log("after save " + maintenancescheduleName)
        toggleButtonMenu().click()
        SaveAs().click()
        dialogConfirm().should('exist').click()
        validationMessage(30000).should('contain', errorMessages.scheduleTypeSaved)
        pageTitle().should('contain', 'Copy of')
        rootBreadcrumb().click()
        search().type(maintenancescheduleName)
        cy.log("before delete ie search: " + maintenancescheduleName)
        // cy.wait(2000);
        gridPageDisplayText().should('contain', 'Displaying 1-2 of 2')
        gridSearchByColumn("Maintenance Schedule Type Grid", 1, maintenancescheduleName)
        gridColumnKebabMenu("Maintenance Schedule Type Grid", 2, 2).click()
        gridColumnKebabMenuDropdown('Delete').click()
        dialog().should('exist')
        validationMessage(30000).should('contain', 'Maintenance Schedule Type deleted')
        gridPageDisplayText().should('contain', 'Displaying 1-1 of 1')

        // delete copy of schedule type
        gridColumnKebabMenu("Maintenance Schedule Type Grid", 2, 2).click()
        gridColumnKebabMenuDropdown('Delete').click()
        dialog().should('exist')
        validationMessage(30000).should('contain', 'Maintenance Schedule Type deleted')
        gridPageDisplayText().should('contain', 'No items found')

    })
})