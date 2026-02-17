describe('Contact Point Validations', function () {
    Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
    });
  it('Check Contact Point Validations', () => {
     cy.CyaraLogin();
     cy.Pulse360GotoScheduleTypes();
     cy.get('div.k-appbar-section button[role=button]').click()
     cy.get('.k-card-title',{ timeout: 10000 }).should('contain','Schedule Type Details')
 
     function generate_random_string(string_length) {
        let random_string = '';
        let random_ascii;
        for(let i = 0; i < string_length; i++) {
            random_ascii = Math.floor((Math.random() * 25) + 97);
            random_string += String.fromCharCode(random_ascii)
        }
        return random_string
    }
    cy.get('button[name="btnSave"]').click()
    cy.get('div[role=alert]').should('contain', 'Enter Schedule Type name')
     cy.get('input[name=name]').type(generate_random_string(129))
     cy.get('button[name="btnSave"]').click()
     cy.get('div[role=alert]').should('contain', 'Schedule Type name must be less than or equal to 128 characters')
     cy.get('input[name=name]').clear()
     const scheduleName = "AutoSchedule" + generate_random_string(50)
     cy.get('input[name=name]').type(scheduleName)
     cy.get('input[name=frequency]').clear()
     cy.get('button[name="btnSave"]').click()
     cy.get('div[role=alert]').should('contain', 'Frequency must be between 1 and 1440 minutes')
     cy.get('input[name=frequency]').type(1441);
     cy.get('button[name="btnSave"]').click()
     cy.get('div[role=alert]').should('contain', 'Frequency must be between 1 and 1440 minutes')
     cy.get('input[name=frequency]').clear()
     cy.get('input[name=frequency]').type(30)
     cy.get('button[name="btnSave"]').click()
     cy.get('div[role=alert]',{ timeout: 10000 }).should('contain', 'Need at least one Schedule')
     cy.get('.k-nonwork-hour[aria-label^="Sunday"][aria-label$="8:00 AM–8:30 AM"]').dblclick()
     cy.get('div.k-window.k-dialog button span.k-button-text').contains('Confirm').click()
     cy.get('div.k-window.k-dialog').should('not.exist');
    cy.get('button[name="btnSave"]').click()
    cy.get('div[role=alert]',{ timeout: 10000 }).should('contain', 'Schedule Type saved successfully')
    cy.get('.k-breadcrumb #schedule-types-breadcrumb').click()
    
    cy.get('[aria-label="Schedule Type Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]').should('contain',scheduleName)
    cy.get('.c-grid-top-header .k-textbox input').type(scheduleName)
    cy.get('[aria-label="Schedule Type Grid"] .k-grid-container [role=rowgroup] [aria-colindex="1"]',{ timeout: 10000 }).should('contain',scheduleName)
    cy.get('[aria-label="Schedule Type Grid"] .k-grid-container .k-table-row[aria-rowindex="2"] td:nth-child(2)').should('contain','30 minutes')

    cy.wait(2000);
    cy.get('[aria-label="Schedule Type Grid"] .k-grid-container [role=rowgroup] [aria-colindex="3"] button[title="Other Actions"]').click()
    cy.get('span.k-link.k-menu-link span.k-menu-link-text').contains('Delete').click()
    cy.get('[role=dialog] .k-window-title.k-dialog-title',{ timeout: 12000 }).should('exist')
   cy.get('div[role=alert]',{ timeout: 30000 }).should('contain', 'Schedule Type deleted')
   cy.get('td.k-table-td',{ timeout: 12000 }).should('contain','Displaying 1-1 of 1')
  
  })
})