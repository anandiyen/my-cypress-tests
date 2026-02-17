
import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { maintenancescheduleType } from '../../../support/pageObjects/maintenancescheduleTypePage';
describe('All Field Validations Maintenance Schedule Type', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });

  it('All Controls in Maintenance Schedule Type screen', () => {

    const { saveButton, cancelButton, Breadcrumb, pageTitle, cardTitle, gridPageViewPageSizeLabel, gotoMaintenanceScheduleTypesPage, appbarAccountName, rootBreadcrumb, AccountTime, searchLabel, search, refresh, gridColumnHeader } = pulse360Page;
    const { calendar,DayTAB,WeekTAB,MonthTAB,DayWeekMonthTABLabel, showFullDay, labelName, calendarHeaders, calendarTimes, AddMaintenanceScheduleType, maintenancescheduleTypeNameInput, maintenancescheduleDayTime, Save, toggleButtonMenu, SaveAs } = maintenancescheduleType;
    cy.CyaraLogin();
    gotoMaintenanceScheduleTypesPage();
    appbarAccountName().should('contain', 'Account')
    AddMaintenanceScheduleType().should('exist')
    rootBreadcrumb().should('contain', 'Maintenance Schedule Types')
    AccountTime().should('exist')
    searchLabel().should('contain', 'Search')
    search().should('exist')
    refresh().should('exist')
    gridColumnHeader().should('contain', 'Type Name')
    gridPageViewPageSizeLabel().should('exist')
    AddMaintenanceScheduleType().click()
    pageTitle().should('contain', 'New Maintenance Schedule Type')
    appbarAccountName().should('contain', 'Account')
    saveButton().should('exist')
    cancelButton().should('exist')
    Breadcrumb().should('contain', 'Maintenance Schedule TypesNew Maintenance Schedule Type')
    cardTitle().should('contain', 'Maintenance Schedule Type Details')
    labelName().should('exist')
    maintenancescheduleTypeNameInput().should('exist')
    maintenancescheduleDayTime("9:30 AM").should('exist')
    calendarHeaders().should('exist')
    calendar().should('exist')
    DayTAB().should('have.attr', 'aria-pressed', 'true');
    WeekTAB().should('have.attr', 'aria-pressed', 'false');
    MonthTAB().should('have.attr', 'aria-pressed', 'false');
    DayWeekMonthTABLabel().contains('Month')
    DayWeekMonthTABLabel().contains('Week')
    DayWeekMonthTABLabel().contains('Day')
    calendarHeaders().should('have.length', 1)  
    calendarTimes().should('have.length', 36) // Total of all ie 8:00-8:30 AM 9:00-9:30 AM etc only business hours
    showFullDay().contains('Show full day').should('exist')
    showFullDay().click()
    showFullDay().contains('Show business hours').should('exist')
    calendarTimes().should('have.length', 96) // Total of all ie 8:00-8:30 AM 9:00-9:30 AM etc only business hours
    WeekTAB().click()
    calendarHeaders().should('have.length', 7)
    calendarTimes().should('have.length', 96)
    MonthTAB().click()
    calendarHeaders().should('have.length', 7)
    calendarTimes().should('have.length', 6)
    showFullDay().contains('Show business hours').should('not.exist')
    showFullDay().contains('Show full day').should('not.exist')
    cancelButton().click()
    pageTitle().should('contain', 'Maintenance Schedule Types')
  })
})