// Import the file from the fixtures folder
let apiKey;
it('GetAPIKEY', () => {
    const endPoint = 'https://phoenix.cyara-qa.com/cyarawebapi/internal/v3.0/user/apitoken';
    cy.request({
        method: 'POST',
        url: `${endPoint}`,
        auth: {
          username: 'platform.apiuser',
          password: 'Platformapiuser@123'
        }
    }).then((response) => {
    expect(response.status).to.eq(200);
    apiKey = response.body.apiKey;
    cy.log("responseBody:",response.body);
    // Add more assertions based on your API response
    const filePath = 'TestCaseIn_step0.xml';

cy.fixture(filePath, 'binary').then((fileContent) => {
  // Convert the binary content to a Blob
  const blob = Cypress.Blob.binaryStringToBlob(fileContent);

  // Create a FormData object and append the file
  const formData = new FormData();
  formData.append('file', blob, 'TestCaseIn_step0.xml');

  // Send the API request with the file
  cy.request({
    method: 'POST',
    url: 'https://phoenix.cyara-qa.com/cyarawebapi/v3.0/accounts/{accountID}/testcases/import', // Replace with your API endpoint
    headers: {
        'Authorization':`${apiKey}`,
   },
   
    body: formData
  }).then((response) => {
    // Handle the response
    expect(response.status).to.eq(200);
   // expect(response.body).to.not.be.empty;
    let  responseBody = response.body;
    //response.results
    cy.log('ResBody:', response.body); // Log the ID value
    //cy.Blob.arrayBufferToBinaryString(response.body).then((binaryString) => {
      /*   if (responseBody.results && response.results.length > 0) {
            // Access the id value from the results array
            const idValue = responseBody.results[0].id;
            expect(idValue).to.exist; // Example assertion
            cy.log('ID Value:', idValue); // Log the ID value
          } else {
            cy.log('No results found in the response body.');
        } */
  });
});
  });
});
