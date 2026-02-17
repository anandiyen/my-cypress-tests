
import { getApiKey, authenticateAndGetApiKey } from "../Pulse360/apiUtils";
let contactData;
let planData;

before(() => {
  cy.fixture('testData').then((data) => {
    contactData = data; // assign to the outer-scoped variable
  });
});
before(() => {
  cy.fixture('plan').then((plandata) => {
    planData = plandata; 
  });
});
describe('Contact Tests', () => {
  let baseURL;
  it.skip('should log base url', () => {
    
    baseURL=contactData.baseURL;
    cy.log(baseURL);
  });

  it.skip('should log contact name', () => {
    cy.log(contactData.startDate);
  });
  it('Overrides planname from fixture', () => {
    let apiKey;
     authenticateAndGetApiKey().then((apiKey1) => {
                    apiKey = apiKey1;
    const dynamicPlanname = `PlanPulse_${Date.now()}`;
    const endPoint = `${contactData.endPointAccounts}` + 9781 + '/plans';
    cy.fixture('plan').then((data) => {
     
      const requestBody = {
        ...data,
        name: dynamicPlanname,
        startDate: contactData.startDate,
        endDate: contactData.endDate,
      };
      cy.log("apikey: " + apiKey);
      cy.request({
        method: 'POST',
        url: `${endPoint}`,
        headers: {
          'Authorization':`${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: requestBody
      }).then((response) => {
        expect(response.status).to.eq(200);
        });
    });
  });
});
})