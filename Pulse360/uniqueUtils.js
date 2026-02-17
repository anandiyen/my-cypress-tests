export const getApiKey = () => {
    return Cypress.env("apiKey");  // Fetch from cypress.env.json or environment variables
  };
  
  export function uniqueName(string_length) {
    let random_string = '';
    let random_ascii;
    for(let i = 0; i < string_length; i++) {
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
        password: "Platformapiuser@123"
      }
    }).then((response) => {
      Cypress.env("apiKey", response.body.apiKey); // Store API key for future use
      return response.body.apiKey;
    });
  };