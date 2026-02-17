export const errorMessages = {
  contactnumberrequiredField: "Number/SIP URI Required",
  contactpointaddingerror: "Contact point adding error",
  contactpointinvalid:"Could not create contact point because this phone number",
  contactpointupdated: "Contact point updated",
  contactpointadded: "Contact point added",
  contactpointduplicate:"this contact number already exists under the same account", // validation message for update/create seems to be different
  contactpointdeleted: "Contact point deleted",
  tagsXSS:"Tag can only have alphanumeric characters, single or double colon, and hyphens",
  errorXSS: "Cannot contain the characters < > or the sequence &#",
  contactpointRange: "Contact point name cannot exceed 100 characters",
  scheudleTypeNamerequired: "Enter Schedule Type name",
  scheduleTypeRange: "Schedule Type name must be less than or equal to 128 characters",
  scheduleTypeSaved: "Schedule Type saved successfully",
  scheduleTypeDuplicate: "because the name is already in use",
  frequencyRange: "Frequency must be between 1 and 1440 minutes",
  schedulecalendarRequired: "Need at least one Schedule",
  monitorRequired: "Enter monitor name",
  monitorNameRange: "Monitor name must be less than or equal to 256 characters",
  monitorcontactpointRequired: "You must choose at least one Contact Point",
  monitorStart:"Starting monitor",
  monitorStarted:"Successfully started monitor",
  monitorStop:"Successfully stopped monitor",
  ruleNameRequired:"Rule name is required",
  ruleSaved:"Rule created successfully: All Test Results will be matched",
  ruleDuplicate:"already exists for Account",
  ruleSaved:"Rule created successfull",
  ruleDeleted:"Rule deleted successfully",
  ruleRequired:"Rule name is required",
  channelrequired:"Channel is required",
  categoryrequired:"Category is required",
  ruleNameNotAllowedChars:"Rule name can only contain letters, numbers, spaces, and dashes",
  ruleNameRange: "Rule name must be between 1 and 50 characters",
  definitionrequired:"Definition is required",
  actionrequired:"Action mode is required",
  metricrequired:"Metric is required",
  metrictyperequired:"Metric type is required",
  successactionrequired:"Success action is required",
  actiontyperequired:"Action type is required",
  clearingretryrequired:"You need at least one clearing retry",
  targetrequired:"Target is required",
  targetvaluerequired:"Target value is required",
  maintenancescheduleTypeSaved: "Maintenance Schedule Type saved successfully",
  maintnancescheudleTypeNamerequired: "Enter Maintenance Schedule Type name",
  maintenancescheduleTypeRange: "Maintenance Schedule Type name must be less than or equal to 128 characters",
};
export const getApiKey = () => {
  return Cypress.env("apiKey");
};

export function uniqueName(string_length) {
  let random_string = '';
  let random_ascii;
  for (let i = 0; i < string_length; i++) {
    random_ascii = Math.floor((Math.random() * 25) + 97);
    random_string += String.fromCharCode(random_ascii)
  }
  return random_string
}
export function uniqueNumber() {
  var text = "";

  for (var i = 0; i < 6; i++)
    text = Math.floor(Math.random() * 2500) + 97000;

  return text;
}
export const authenticateAndGetApiKey = () => {
  return cy.request({
    method: "POST",
    url: "https://phoenix.cyara-qa.com/cyarawebapi/internal/v3.0/user/apitoken",
    auth: {
      username: "platform.apiuser",
     //pwd is in cypress.config.js
     password: Cypress.env('pulse360PasswordAPI')
    }
  }).then((response) => {
    Cypress.env("apiKey", response.body.apiKey); // Store API key for future use
    return response.body.apiKey;
  });
};

export function selectKendoDropdownItem(dropdownSelector, itemText) {
    // Click to open the dropdown
  const getElement = (el) => (typeof el === 'function' ? el() : cy.get(el));
  getElement(dropdownSelector, { timeout: 10000 }).click();
    //cy.get(dropdownSelector).click();
  
    // Select the item by its text
    cy.get('.k-list-item-text')
  
      .contains(itemText)
      .click();
  }
  

export function checkValueMaxLimit(selector, value, maxAllowed, type = 'number') {
  cy.get(selector, { timeout: 10000 })
    .should('exist')
    .should('be.visible')
    .should('be.enabled')
    .then(($input) => {
      cy.wrap($input)
        .clear({ force: true })
        .type(value.toString(), { force: true })
        .then(() => {
          const enteredValue = $input.val();

          if (type === 'number') {
            const numericValue = parseFloat(enteredValue);
            expect(numericValue).to.be.at.most(maxAllowed);
          } else if (type === 'string') {
            expect(enteredValue.length).to.be.at.most(maxAllowed);
          } else {
            throw new Error(`Unsupported type "${type}". Use "number" or "string".`);
          }
        });
    });
}

export function checkTextFieldAllValidations({
  description = "Check Text Field Validations",
  fieldTextbox,                          // Can be selector string or Cypress function
  value,
  required = false,
  minLength = null,
  maxLength = null,
  pattern = null,
  fieldvalidationMessage,         // Required if shouldPass is false (can be string or fn)
  validationMessage,
  saveButton,                    // Required: can be string or fn
  shouldPass = true,
}) {
  if (!saveButton) {
    throw new Error('`saveButton` is required.');
  }

  if (!shouldPass && (!fieldvalidationMessage || !validationMessage)) {
    throw new Error(
      '`fieldvalidationMessage` and `validationMessage` are required when `shouldPass` is false.'
    );
  }

  const getElement = (el) => (typeof el === 'function' ? el() : cy.get(el));
  cy.log(`Check  ${description}`);
  getElement(fieldTextbox, { timeout: 10000 })
    .should('exist')
    .should('be.visible')
    .should('be.enabled')
    .then(($input) => {
      const chain = cy.wrap($input).clear({ force: true });

      if (value) {
        chain.type(value, { force: true });
      } else {
        chain.blur(); // trigger validation
      }

      chain.then(() => {
        getElement(saveButton).click({ force: true });

        const enteredText = $input.val();

        if (shouldPass) {
          if (required) {
            expect(enteredText).to.not.be.empty;
          }
          if (minLength !== null) {
            expect(enteredText.length).to.be.at.least(minLength);
          }
          if (maxLength !== null) {
            expect(enteredText.length).to.be.at.most(maxLength);
          }
          if (pattern) {
            expect(enteredText).to.match(pattern);
          }
        } else {
          getElement(fieldvalidationMessage, { timeout: 12000 })
            .should('be.visible')
            .and('contain', validationMessage);
        }
      });
    });
}