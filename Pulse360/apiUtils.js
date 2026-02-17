export const getApiKey = () => {
    return Cypress.env("apiKey");  // Fetch from cypress.env.json or environment variables
  };
  
  export const authenticateAndGetApiKey = () => {
     return cy.request({
      method: "POST",
      url: "https://phoenix.cyara-qa.com/cyarawebapi/internal/v3.0/user/apitoken",
      auth: {
        username: "platform.apiuser",
        password: "Platformapiuser@123"
  
      }
    }).then((response) => {
      Cypress.env("apiKey", response.body.apiKey); // Store API key for future use
      return response.body.apiKey;
    });
  };