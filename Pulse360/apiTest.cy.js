let testData;

before(() => {
  cy.fixture('testData').then((data) => {
    testData = data; // assign to the outer-scoped variable
  });
});

describe('API Tests with Authorization and Other Headers', () => {
  let token; // = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzMTAzNzJmMS02MTA5LTQyZjUtYmY2OS0yYTI0ZWUyYzJkYmEiLCJuYW1laWQiOiIzMTAzNzJmMS02MTA5LTQyZjUtYmY2OS0yYTI0ZWUyYzJkYmEiLCJuYW1lIjoicGxhdGZvcm0udXNlciIsInJvbGUiOlsiQmlsbGluZyIsIlBsYXRmb3JtVXNlckFkbWluIiwiUUFBbmFseXN0IiwiQWRtaW4iLCJPcGVyYXRpb25zRW5naW5lZXIiLCJCb3RpdW1UZXN0TWFuYWdlciIsIkJvdGl1bUFkbWluIiwiRGFzaGJvYXJkQWRtaW4iLCJFeGVjdXRpdmVEYXNoYm9hcmQiLCJDQ01SZXBvcnRpbmciLCJEZXZlbG9wbWVudEVuZ2luZWVyIiwiTGl2ZVZRQWdlbnRBZG1pbiIsIk1hcmtldGluZyIsIk9wZXJhdGlvbnNMZWFkIiwiRGV2ZWxvcG1lbnRMZWFkIiwiQnVzaW5lc3NBbmFseXN0IiwiUGxhdGZvcm1Vc2VyIiwiQm90aXVtR3Vlc3QiLCJMaXZlVlFBZG1pbiIsIlVzZXJBZG1pbiIsIlFBTGVhZCIsIkxpdmVWUVNlY09wcyIsIlFBRW5naW5lZXIiLCJDQ01BZG1pbiIsIkJvdGl1bVRlc3RlciIsIkJ1c2luZXNzRXhlY3V0aXZlIiwiTGl2ZVZRUmVwb3J0aW5nIiwiUmVwb3J0aW5nIiwiUGxhdGZvcm1BZG1pbiIsIkxpdmVWUUFnZW50Q29udHJvbCJdLCJhY2NvdW50cyI6IioiLCJhY2NvdW50LWd1aWRzIjoiKiIsIm5iZiI6MTc0Mjc5MDUxMSwiZXhwIjoxNzQyODc2OTExLCJpYXQiOjE3NDI3OTA1MTEsImlzcyI6IkN5YXJhQXV0aG9yaXplciIsImF1ZCI6IkN5YXJhTWljcm9zZXJ2aWNlcyJ9.0Nk09iD_80cbgyhj5iqM6xkEZbA8mrx9E0Ld6KMIHcQ';
  let apiKey;
  let accountId = 9796;
  // let baseURL ;
  let accountName;
  //let startDate; // = '2025-03-24T02:13:15.261Z';
  //let endDate; // = '2029-02-24T02:13:15.261Z';
  function uniqueName(string_length) {
    let random_string = '';
    let random_ascii;
    for (let i = 0; i < string_length; i++) {
      random_ascii = Math.floor((Math.random() * 25) + 97);
      random_string += String.fromCharCode(random_ascii)
    }
    return random_string
  }


  it.skip('Testing', function () {
    //  let endPoint1 = this.testData.endPoint; // ✅ works fine
    cy.log(testData.baseURL); // ✅ works fine
    cy.log(testData.startDate + ":" + testData.endDate); // ✅ works fine
    // const endPoint = 'https://phoenix.cyara-qa.com/cyarawebapi/internal/v3.0/user/apitoken';
    cy.request({
      method: 'POST',
      url: `${testData.endPoint}`,
      auth: {
        username: 'platform.apiuser',
        password: 'Platformapiuser@123'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      apiKey = response.body.apiKey;

      // Add more assertions based on your API response
    });

  });

  it.skip('GetContactPointVersion', () => {
    const endPoint = 'contact-point/version';
    cy.request({
      method: 'GET',
      url: `${contactData.baseURL}${endPoint}`,
      headers: {
        'x-cyara-authorizer-token': `${token}`,
        'x-cyara-account-id': `${accountId}`,
        'Authorization': `${apiKey}`,
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      // Add more assertions based on your API response
    });
  });

  it.skip('CreateSchedule', () => {
    const endPoint = 'schedule-type/schedule-types';
    const requestBody = {
      "scheduleTypeName": "C_ScheduleName",
      "frequency": 1440,
      "schedules": [
        {
          "dayOfWeek": "Monday",
          "startTime": "08:00:00",
          "endTime": "09:00:00"
        }
      ],
      "isDefault": false
    };
    cy.request({
      method: 'POST',
      url: `${contactData.baseURL}${endPoint}`,
      headers: {
        'x-cyara-authorizer-token': `${token}`,
        'x-cyara-account-id': `${accountId}`,
        'Authorization': `${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: requestBody
    }).then((response) => {
      expect(response.status).to.eq(200);
      // Add more assertions based on your API response
    });
  });

  it.skip('GetSchedulesALL', () => {
    const endPoint = 'schedule-type/schedule-types';
    cy.request({
      method: 'GET',
      url: `${baseURL}${endPoint}`,
      headers: {
        'x-cyara-authorizer-token': `${token}`,
        'x-cyara-account-id': `${accountId}`,
        'Authorization': `${apiKey}`,
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      // Add more assertions based on your API response
    });
  });

  it('GetAPIKEY', () => {
    const endPoint = 'https://phoenix.cyara-qa.com/cyarawebapi/internal/v3.0/user/apitoken';
    cy.request({
      method: 'POST',
      url: endPoint,
      auth: {
        username: 'platform.apiuser',
        password: 'Platformapiuser@123'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      apiKey = response.body.apiKey;
      cy.log(apiKey);
      // Add more assertions based on your API response
    });
  });
  it('Gettoken', () => {
    const endPoint = `${testData.endPointAPIToken}`;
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
      // Add more assertions based on your API response
    });
  });
  it.skip('CreateAccount', () => {
    accountName = "APIAccountPulse360" + Date.now();
    const endPoint = 'https://phoenix.cyara-qa.com/cyarawebapi/v3.0/accounts';
    cy.log(testData.baseURL); // ✅ works fine
    cy.log(testData.startDate + ":" + testData.endDate); // ✅ works fine

    const requestBody = {
      "name": `${accountName}`,
      "dateActivated": `${testData.startDate}`, //2023-02-24T02:13:15.261Z
      "dateExpires": `${testData.endDate}`, //2025-02-24T02:13:15.261Z
      "country": "Australia",
      "timeZone": "Dateline Standard Time",
      "storageBackend": "AmazonS3",
      "notificationEmails": [

      ],
      "active": true,
      "identityProviderId": "",
      "settings": {
        "crawler": {
          "enabled": false,
          "useSpeechReplies": false
        },
        "voice": {
          "recognitionLanguage": {
            "code": "en-AU",
            "description": "English-Australian, Karen"
          },
          "textToSpeechVoice": {
            "code": "Australian English, Karen",
            "description": "English, Australia"
          },
          "recognitionPool": "Nuance10",
          "transcriptionSpeaker": {
            "name": "English-Australian, Karen",
            "recognitionLanguage": {
              "code": "en-AU",
              "description": "English-Australian, Karen"
            }
          },
          "mos": false,
          "outbound": false,
          "outboundWhitelist": [
          ],
          "allowBlankCallingNumbers": false,
          "inboundBlacklist": [
          ],
          "inboundWhitelist": [
          ],
          "maximumAps": 20,
          "majorConfidence": 60,
          "minorConfidence": 80,
          "majorMos": 3.2,
          "minorMos": 3.5,
          "preConnectRetryAttempts": "",
          "testCaseValidationLimit": ""
        },
        "runLoadCampaignWithoutApproval": false,
        "runLoadCampaignWithoutBooking": false,
        "accountUsageReport": false,
        "servicesEnabled": false,
        "enhancedConfidenceAlgorithm": "Lenient",
        "reportEmailDomainWhitelist": [

        ]
      }
    };
    cy.request({
      method: 'POST',
      url: `${endPoint}`,
      headers: {
        'Authorization': `${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: requestBody
    }).then((response) => {
      expect(response.status).to.eq(200);
      accountId = response.body.accountId;
      cy.log("Account ID: " + accountId);
    });
  });

  it.skip('CreatePlan', () => {
    const endPoint = 'https://phoenix.cyara-qa.com/cyarawebapi/v3.0/accounts' + `/${accountId}` + '/plans';
    accountName = "APIPulse360Plan" + Date.now();
    const requestBody = {
      "name": `${accountName}`,
      "startDate": `${startDate}`,
      "endDate": `${endDate}`,
      "minimumFrequency": 15, "subType": "Speech", "settings": { "premium": false, "inCountryEnabled": false, "maximumAps": 10.0 },
      "note": "Pulse360 Plan", "channel": "Voice", "type": "Pulse", "concurrency": 1, "notificationEmails": []
    }
    cy.request({
      method: 'POST',
      url: `${endPoint}`,
      headers: {
        'Authorization': `${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: requestBody
    }).then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it.skip('ImportTestCase', () => {
    const filePath = 'TestCasesInOutStep0.xml';
    cy.readFile("cypress/fixtures/TestCasesInOutStep0.xml").then((xmlContent) => {
      cy.request({
        method: "POST",
        url: "https://phoenix.cyara-qa.com/cyarawebapi/v3.0/accounts/9818/testcases/import",
        body: xmlContent,
        headers: { 'Authorization': `${apiKey}`, "Content-Type": "application/xml" }
      }).then((response) => {
        cy.log("Response:", response.body);
        //  const text = new TextDecoder().decode(response.body);
        //    const json = JSON.parse(text);
        const testcaseID = response.body.results[0].id;
        cy.log('ID:', testcaseID);
        cy.log("Json:" + response.body);
        //      cy.log("body:" + text);

      });
    })
    // Inbound
    cy.readFile("cypress/fixtures/TestCases_IN.xml").then((xmlContent) => {
      cy.request({
        method: "POST",
        url: "https://phoenix.cyara-qa.com/cyarawebapi/v3.0/accounts/9818/testcases/import",
        body: xmlContent,
        headers: { 'Authorization': `${apiKey}`, "Content-Type": "application/xml" }
      }).then((response) => {
        cy.log("Response:", response.body);
        //  const text = new TextDecoder().decode(response.body);
        //    const json = JSON.parse(text);
        const testcaseID = response.body.results[0].id;
        cy.log('ID:', testcaseID);
        cy.log("Json:" + response.body);
        //      cy.log("body:" + text);

      });
    });
    /*   cy.fixture(filePath, 'binary').then((fileContent) => {
          const blob = Cypress.Blob.binaryStringToBlob(fileContent);
          const formData = new FormData();
          formData.append('file', blob, 'TestCasesInOutStep0.xml');
      
        // Send the API request with the file
        cy.request({
          method: 'POST',
          url: "https://phoenix.cyara-qa.com/cyarawebapi/v3.0/accounts/9818/testcases/import", 
          headers: {
              'Authorization':`${apiKey}`,
     //       'Content-Type': 'multipart/form-data',
            'Content-Type': 'form-data',
          },
          encoding: 'utf8',
          body: formData,
        }).then((response) => {
      
          // Handle the response
          expect(response.status).to.eq(200);
          const text = new TextDecoder().decode(response.body);
           const json = JSON.parse(text);
           const testcaseID = json.results[0].id;
           const testcaseID1 = json.results[1].id;
          cy.log('ID:', testcaseID1);
          cy.log("Json:" + json);
          cy.log("body:" + text);
        }); */
    //});

  });
  it('Check TrendLinefor account id  9796', () => {
    let endPoint = 'contact-point/contact-points:filter';
    let contactPointID = '6ecbedaf-8738-4145-a6c9-e5424d27b488'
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
      cy.log(`${testData.basePortalURL}` + accountId)
      //////
      //// check trendlines by date
      requestBody = {
        "contactPointId": `${contactPointID}`,
        "fromDate": "2025-05-21T05:00:27.621Z",
        "toDate": "2025-05-21T22:03:27.621Z",
        "searchText": "",
        "searchColumn": "ContactValue",
        "offset": 0,
        "limit": 20,
        "startTimeFrom": "2025-05-21T05:00:27.621Z",
        "startTimeTo": "2025-05-21T22:03:27.621Z",
        "endTimeFrom": "2025-05-21T05:03:27.621Z",
        "endTimeTo": "2025-05-21T22:03:27.621Z",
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

            cy.log("media id" + response.body.data[i].mediaTypeId)
            cy.log("start date" + response.body.data[i].actualStartDate)
            expect(response.body.data[i].mediaTypeId).to.be.eq(1)
            expect(response.body.data[i].actualStartDate).to.be.not.null
            expect(response.body.data[i].actualEndDate).to.be.not.null
            expect(response.body.data[i].resultTypeId).to.be.oneOf(['Success', 'Failed']);
            expect(response.body.data[i].testResultCategory).to.be.not.null
            expect(response.body.data[i].isAnsweringFailure).to.be.oneOf([true, false]);
          }
        }
      })
    })
  })

});
