
import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { scheduleType } from '../../../support/pageObjects/scheduleTypePage'
describe('All Field Validations', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });

  it('All Controls in Schedule Type screen', () => {
   
    const { saveButton,cancelButton,Breadcrumb,pageTitle,cardTitle,gridPageViewPageSizeLabel,gotoScheduleTypesPage, appbarAccountName,rootBreadcrumb,AccountTime,searchLabel,search,refresh,gridColumnHeader } = pulse360Page;
    const { showFullDay,calendarTimes, AddScheduleType, scheduleTypeInput, frequencyInput, scheduleDayTime,labelName,labelFrequency,labelMinutes,calendarHeaders } = scheduleType;
    cy.CyaraLogin();
    gotoScheduleTypesPage();
    appbarAccountName().should('contain', 'Account')
    AddScheduleType().should('exist')
    rootBreadcrumb().should('contain', 'Schedule Types')
    AccountTime().should('exist')
    searchLabel().should('contain', 'Search')
    search().should('exist')
    refresh().should('exist')
    gridColumnHeader().should('contain', 'Type Name')
    gridColumnHeader().should('contain', 'Frequency')
    gridPageViewPageSizeLabel().should('exist')
    AddScheduleType().click()
    pageTitle().should('contain', 'New Schedule Type')
    appbarAccountName().should('contain', 'Account')
    saveButton().should('exist')
    cancelButton().should('exist')  
    Breadcrumb().should('contain', 'Schedule TypesNew Schedule Type')
    cardTitle().should('contain', 'Schedule Type Details')
    labelName().should('exist')
    labelFrequency().should('exist')
    frequencyInput().should('exist')
    frequencyInput().should('have.value', '15');
    scheduleTypeInput().should('exist')
    labelMinutes().should('exist')
    scheduleDayTime().should('exist')
    scheduleDayTime('Monday', '8:00 AM–8:30 AM').should('exist')
    calendarHeaders().should('exist')
    calendarHeaders().should('have.length',7)  // Total of all ie sunday monday etc
    calendarTimes().should('have.length', 36) // Total of all ie 8:00-8:30 AM 9:00-9:30 AM etc only business hours
    showFullDay().contains('Show full day').should('exist')
    showFullDay().click()
    showFullDay().contains('Show business hours').should('exist')
    calendarTimes().should('have.length', 96) // Total of all ie 8:00-8:30 AM 9:00-9:30 AM etc only business hours
    cancelButton().click()
    pageTitle().should('contain', 'Schedule Types')
  })
})