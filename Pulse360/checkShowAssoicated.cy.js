import { pulse360Page } from '../../support/pageObjects/pulse360Page'
import { monitor } from '../../support/pageObjects/monitorPage'
describe('CheckMonitorScreen', function () {
  let totalCount1;
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });
  it('Check SelectAll and Visible for contact points and test flow', () => {
    cy.CyaraLogin();
    cy.get('h1[role=heading]', { timeout: 50000 }).should('contain', 'Home')
    pulse360Page.gotoMonitorsPage()

    pulse360Page.pageTitle().should('contain', 'Monitors')
    monitor.AddMonitor().click()

    cy.visit('https://phoenix.cyara-qa.com/cyara-app/9768/monitor/create');

    monitor.ContactPointsTAB().click()
    cy.get('.c-grid-action-container button[role=button] .k-button-text', { timeout: 80000 }).should('exist')

    pulse360Page.gridColumnCheckbox('Contact Point Grid', 2, 1).click()
    monitor.AddToMonitor().click()
    monitor.ShowAssociatedContactPoints().click()
    pulse360Page.gridPageDisplayText().should('contain', 'Displaying 1-1 of 1 Contact Point(s)')
    monitor.ShowAssociatedContactPoints().click()
    pulse360Page.gridPageDisplayText().should('contain', 'Displaying 1-20')
    monitor.ShowAssociatedContactPoints().click()
    cy.get('[aria-rowindex="2"] input[type=checkbox]').click()
    monitor.RemovefromMonitor().click()
    pulse360Page.gridNoRecords().should('exist')
    pulse360Page.gridPageDisplayText().should('not.be.visible')

    // check for test flow
    monitor.TestFlowsTAB().click()
    monitor.ShowAssociatedTestFlows().click()
    pulse360Page.gridNoRecords().should('exist')
    monitor.ShowAssociatedTestFlows().click()
    pulse360Page.gridPageDisplayText().should('contain', 'Displaying 1-20') // need to update if 20 records are not there
    pulse360Page.gridColumnCheckbox('Testcase Grid', 2, 1).click()
    monitor.AddToMonitor().click()
    monitor.ShowAssociatedTestFlows().click()
    pulse360Page.gridPageDisplayText().should('contain', 'Displaying 1-1 of 1 Test Flows')
    pulse360Page.gridColumnCheckbox('Testcase Grid', 2, 1).click()
    monitor.RemovefromMonitor().click()
    pulse360Page.gridNoRecords().should('exist')
    pulse360Page.gridPageDisplayText().should('not.be.visible')

  })
})