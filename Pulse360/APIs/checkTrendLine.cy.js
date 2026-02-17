//import { getApiKey, authenticateAndGetApiKey} from "../../../Pulse360/apiUtils";
import { getApiKey, authenticateAndGetApiKey } from "../../Pulse360/commonFunctions";
let testData;
let fromDate = "" //"2025-05-21T10:03:27.621Z"
let toDate = "" //"2025-05-21T11:03:27.621Z"
before(() => {
  cy.fixture('testData').then((data) => {
    testData = data; // assign to the outer-scoped variable
  });
});

describe('API Tests with Authorization and Other Headers', () => {
  let token; 
  let apiKey;
  let accountId = 9796;
  let contactPointID = '6ecbedaf-8738-4145-a6c9-e5424d27b488';
it('Get API Key and Token', () => {
    authenticateAndGetApiKey().then((apiKey1) => {
     apiKey = apiKey1;
    let endPoint = `${testData.endPointAPIToken}`;
    cy.request({
      method: 'GET',
      url: `${endPoint}`,
      headers: {
        'x-cyara-account-id': `${accountId}`,
        'Authorization': `${apiKey}`,
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      token = response.body.data.token;
        });
  });
  
})
it('Check TrendLinefor account id  9796', () => {
    let endPoint = 'contact-point/contact-points:filter';
  //  let contactPointID = '6ecbedaf-8738-4145-a6c9-e5424d27b488'
    let requestBody = {
      "contactPointIds": [
        `${contactPointID}`
      ],
      "searchText": "",
      "searchColumn": "ContactValue",
      "offset": 0,
      "limit": 0,
      "sortBy": [
        {
          "column": "ContactValue",
          "dir": "Asc",
          "ordinalValues": [
            {
              "options": {
                "propertyNameCaseInsensitive": true
              },
              "parent": "string",
              "root": "string"
            }
          ]
        }
      ]
    }
    cy.request({
      method: 'POST',
      url: `${testData.baseURL}${endPoint}`,
      headers: {
        'x-cyara-authorizer-token': `${token}`,
        'x-cyara-account-id': `${accountId}`,
        'Authorization': `${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: requestBody
    }).then((response) => {
      expect(response.status).to.eq(200);
      cy.log(response.body.data)
      cy.log("uptime:" + response.body.data.contactPoints[0].uptime)
      expect(response.body.data.contactPoints[0].uptime).to.be.greaterThan(0)
      expect(response.body.data.contactPoints[0].totalCount).to.be.eq(1)
      expect(response.body.data.contactPoints[0].name).to.be.eq("9799")
      expect(response.body.data.contactPoints[0].contactValue).to.be.eq("9799")
      expect(response.body.data.contactPoints[0].channel).contains("Voice")
      expect(response.body.data.contactPoints[0].direction).contains("Inbound")
      expect(response.body.data.contactPoints[0].monitored).to.be.eq(true)
      expect(response.body.data.contactPoints[0].lastResultsFetched).to.be.not.null

      const incidentTrendlineList = response.body.data.contactPoints[0].incidentTrendlineList;
      const incidentTotal = incidentTrendlineList.length;
      cy.log("total count" + incidentTotal)
      expect(incidentTotal).to.be.eq(24)
      expect(response.body.data.contactPoints[0].incidentTrendlineList[0].segment).to.be.eq(0)
      expect(response.body.data.contactPoints[0].incidentTrendlineList[0].result).to.be.oneOf(['Success', 'Failed']);
      expect(response.body.data.contactPoints[0].incidentTrendlineList[0].fromDate).to.be.not.null
      expect(response.body.data.contactPoints[0].incidentTrendlineList[0].toDate).to.be.not.null
     
      const now = new Date();
cy.clock(now.getTime());  // Freeze the clock to the current date and time
cy.log("Actual:" + now.toISOString())
toDate = now.toISOString()
now.setHours(now.getHours() - 1);
fromDate = now.toISOString()

cy.log("Minus 1:" + now.toISOString())
      //////
      //// check trendlines by date
      requestBody = {
        "contactPointId": `${contactPointID}`,
      //  "fromDate": "2025-05-21T10:00:27.621Z",
          "fromDate": fromDate,
      //  "toDate": "2025-05-21T11:03:27.621Z",
          "toDate": toDate,
        "searchText": "",
        "searchColumn": "ContactValue",
        "offset": 0,
        "limit": 20,
        "startTimeFrom":fromDate,
        "startTimeTo": toDate,
        "endTimeFrom": fromDate,
        "endTimeTo": toDate,
        "sortBy": [
          {
            "column": "ContactValue",
            "dir": "Asc",
            "ordinalValues": [
              {
                "options": {
                  "propertyNameCaseInsensitive": true
                },
                "parent": "string",
                "root": "string"
              }
            ]
          }
        ]
      }
      endPoint = "contact-point/test-results:filter"
      cy.request({
        method: 'POST',
        url: `${testData.baseURL}${endPoint}`,
        headers: {
          'x-cyara-authorizer-token': `${token}`,
          'x-cyara-account-id': `${accountId}`,
          'Authorization': `${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: requestBody
      }).then((response) => {
        expect(response.status).to.eq(200);
        cy.log("data length" + response.body.data.length)
        //const t = response.body.data
        //cy.log(`logmedia ${JSON.stringify(t)}`);


        if (response.body.data.length > 0) {

          for (let i = 0; i < response.body.data.length; i++) {

            expect(response.body.data[i].mediaTypeId).to.be.eq(1)
            expect(response.body.data[i].actualStartDate).to.be.not.null
            expect(response.body.data[i].actualEndDate).to.be.not.null
            expect(response.body.data[i].resultTypeId).to.be.oneOf(['Success', 'Failed']);
         //   expect(response.body.data[i].resultTypeId).to.equal('Success');
            expect(response.body.data[i].testResultCategory).to.be.not.null
            expect(response.body.data[i].isAnsweringFailure).to.be.oneOf([true, false]);
          }
        }
      })
    })
})
})
