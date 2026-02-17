import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { rulesAndActions } from '../../../support/pageObjects/rulesAndActionsPage';
import { errorMessages, uniqueName, uniqueNumber, checkTextFieldAllValidations } from '../commonFunctions';
describe('Create Rule', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });

  it('Create Rule', () => {
    const { TargetSectionControls,Cancel,Save,ActionSectionControls,RulesSectionControls,DefinitionSectionControls, AddRule } = rulesAndActions;
    const {gridSearchByRowID,gridColumnKebabMenuWithTR, gridSearchByColumn,gridPageDisplayText,search,DropdownSelectedValue,DropdownSelectedListValue,gotoRulesAndActionsPage, saveButton, validationMessage, dialogConfirm, dialog } = pulse360Page;
  
    cy.CyaraLogin();
    gotoRulesAndActionsPage();
    AddRule().click()


    checkTextFieldAllValidations({
      description: "RuleNameBlank",
      fieldTextbox: RulesSectionControls().ruleNameInput,
      value: '',
      fieldvalidationMessage: validationMessage,
      validationMessage: errorMessages.ruleNameRequired,
      saveButton: Save,
      shouldPass: false,
    });

  validationMessage().should('contain', errorMessages.categoryrequired)
  validationMessage().should('contain', errorMessages.channelrequired)
  
    checkTextFieldAllValidations({
      description: "Rule Name not allowed XSS <>",
      fieldTextbox: RulesSectionControls().ruleNameInput,
      value: '<>',
      fieldvalidationMessage: validationMessage,
      validationMessage: errorMessages.ruleNameNotAllowedChars,
      saveButton: Save,
      shouldPass: false,
    });

    checkTextFieldAllValidations({
      description: "Rule Name not allowed XSS &#",
      fieldTextbox: RulesSectionControls().ruleNameInput,
      value: '&#',
      fieldvalidationMessage: validationMessage,
      validationMessage: errorMessages.ruleNameNotAllowedChars,
      saveButton: Save,
      shouldPass: false,
    });

     checkTextFieldAllValidations({
      description: "Rule Name > 50",
      fieldTextbox: RulesSectionControls().ruleNameInput,
      value: uniqueName(51),
      maxLength: 50,
      pattern: '/^[a-zA-Z0-9]+$/',
      fieldvalidationMessage: validationMessage,
      validationMessage: errorMessages.ruleNameRange,
      saveButton: Save,
      shouldPass: false,
    }); 

    let ruleName = "AutoRule" + uniqueName(42);
    
    RulesSectionControls().ruleNameInput().clear();
    RulesSectionControls().ruleNameInput().type(ruleName);
    RulesSectionControls().channel().click();
    DropdownSelectedValue().contains('Voice').click()
    RulesSectionControls().category().click();
    DropdownSelectedListValue().contains('Answering').click()
    Save().click()
    validationMessage().should('contain',errorMessages.definitionrequired)
       
    DefinitionSectionControls().addNewMetric().click()
    Save().click()
    validationMessage().should('contain',errorMessages.metricrequired)
    validationMessage().should('contain',errorMessages.metrictyperequired)
    validationMessage().should('contain',errorMessages.actionrequired)
    DefinitionSectionControls().metricDropdown().click()
    DropdownSelectedListValue().contains('Step Number').click()
    DefinitionSectionControls().typeDropdown().type(0)
    ActionSectionControls().targetmatchOption().click()
    Save().click()
    validationMessage().should('contain',errorMessages.successactionrequired)
    ActionSectionControls().addNewSection().click()
    Save().click()
    validationMessage().should('contain',errorMessages.actiontyperequired)
    ActionSectionControls().actionTypeDropdown().click()
    DropdownSelectedValue().contains('Send Email').click()
    Save().click()
    validationMessage().should('contain',errorMessages.clearingretryrequired)
    TargetSectionControls().addNewTarget().click()
    Save().click()
    validationMessage().should('contain',errorMessages.targetrequired)
    TargetSectionControls().metricDropdown().click()
    DropdownSelectedValue().contains('Country').click()
     validationMessage().should('contain',errorMessages.targetvaluerequired)
    TargetSectionControls().typeDropdown().click()
    DropdownSelectedValue().contains('Andorra').click()
    ActionSectionControls().actionTypeDropdown().click()
    DropdownSelectedValue().contains('Retry').click()
    Save().click()
    validationMessage().should('contain',errorMessages.ruleSaved)
    // check duplicate
    gotoRulesAndActionsPage();
    AddRule().click()
    RulesSectionControls().ruleNameInput().type(ruleName);
    RulesSectionControls().channel().click();
    DropdownSelectedValue().contains('Voice').click()
    RulesSectionControls().category().click();
    DropdownSelectedListValue().contains('Answering').click()
    DefinitionSectionControls().addNewMetric().click()
    DefinitionSectionControls().metricDropdown().click()
    DropdownSelectedListValue().contains('Step Number').click()
    DefinitionSectionControls().typeDropdown().type(0)
    ActionSectionControls().targetmatchOption().click()
     ActionSectionControls().addNewSection().click()
    ActionSectionControls().actionTypeDropdown().click()
    DropdownSelectedValue().contains('Retry').click()
    Save().click()
    validationMessage().should('contain',errorMessages.ruleDuplicate)
    Cancel().click()
    search().type(ruleName)
    gridSearchByColumn("Rules Grid",1, ruleName)

    gridColumnKebabMenuWithTR("Rules Grid", 1, 5).click()
    validationMessage(10000).should('contain', errorMessages.ruleDeleted)
   })
})