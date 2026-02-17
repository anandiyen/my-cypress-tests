import { getApiKey, authenticateAndGetApiKey } from "../Pulse360/commonFunctions";
let testData;

before(() => {
  cy.fixture('testData').then((data) => {
    testData = data; 
  });
});

describe('API Pulse 360 End to End', () => {
    let token;  
    let apiKey; 
    let  accountId;
    let scheduleTypeID;
    let scheduleID;
    let scheduleID1;
    let scheduleID2;
    let scheduleName;
    let contactPointId;
    let contactValue;
    let monitorId;
    let testcaseID ;
    let campaignID;
    let dashboardID;
    let serviceID;
    let accountName ;
    let monitorEnabled = true
    let scheduleIDs
    before(() => {
      cy.fixture('testData').as('testData');
    });
    
    function uniqueName(string_length) {
        let random_string = '';
        let random_ascii;
        for(let i = 0; i < string_length; i++) {
            random_ascii = Math.floor((Math.random() * 25) + 97);
            random_string += String.fromCharCode(random_ascii)
        }
        return random_string
    }
    function generateNumber() {
        var text = "";
          
        for (var i = 0; i < 6; i++)
          text = Math.floor(Math.random() * 2500) + 97000;
    
        return text;
      }

    /*   it('GetAPIKEY', () => {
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
        // Add more assertions based on your API response
      });
    }); */
    it('CreateAccount', () => {
    
       authenticateAndGetApiKey().then((apiKey1) => {
                apiKey = apiKey1;
      accountName = "APIAccountPulse360" + Date.now();
       const endPoint = testData.endPointAccounts;
      const requestBody = {
  "name": `${accountName}`, 
  "dateActivated": `${testData.startDate}`, 
  "dateExpires": `${testData.endDate}`, 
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
      "mos": true,
      "outbound": true,
      "outboundWhitelist": ["9000..999"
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
    "runLoadCampaignWithoutApproval": true,
    "runLoadCampaignWithoutBooking": true,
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
          'Authorization':`${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: requestBody
      }).then((response) => {
        expect(response.status).to.eq(200);
        accountId = response.body.accountId;
        cy.log("Account ID: " + accountId);
      });
    });
    });
    
    it('CreatePlan Pulse', () => {
      const endPoint = `${testData.endPointAccounts}` + accountId + '/plans';
      accountName = "APIPulse360Plan" + Date.now();
      const Edate = new Date(testData.endDate);
      Edate.setDate(Edate.getDate() - 1);
     const requestBody = {
    "name": `${accountName}`, 
    "startDate": `${testData.startDate}`, 
  //  "endDate": `${testData.endDate}`, 
    "endDate" : `${Edate.toISOString()}`,
    "minimumFrequency":1,"subType":"Speech","settings":{"premium":false,"inCountryEnabled":false,"maximumAps":10.0},
    "note":"Pulse360 Plan","channel":"Voice","type":"Pulse","concurrency":5,"notificationEmails":[]
        }

        // add code to create outbound plan also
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

      it('CreatePlan Outbound', () => {
        const endPoint = `${testData.endPointAccounts}` + accountId + '/plans';
        accountName = "APIOutboundPlan" + Date.now();
        const Edate = new Date(testData.endDate);
        Edate.setDate(Edate.getDate() - 1);
       const requestBody = {
      "name": `${accountName}`, 
      "startDate": `${testData.startDate}`, 
   //   "endDate": `${testData.endDate}`, 
      "endDate" : `${Edate.toISOString()}`,
      "minimumFrequency":3,"subType":"Speech","settings":{"premium":false,"inCountryEnabled":false,"maximumAps":10.0},
      "note":"Pulse360 Plan","channel":"Voice","type":"Outbound","concurrency":5,"notificationEmails":[]
          }
  
          // add code to create outbound plan also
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

    it('ImportTestCase', () => {
      const filePath = 'TestCasesInOutStep0.xml';

      cy.fixture(filePath, 'binary').then((fileContent) => {
          const blob = Cypress.Blob.binaryStringToBlob(fileContent);
          const formData = new FormData();
        formData.append('file', blob, 'TestCasesInOutStep0.html');
      
        // Send the API request with the file
        cy.request({
          method: 'POST',
          url: `${testData.endPointAccounts}` + accountId + '/testcases/import', 
          headers: {
              'Authorization':`${apiKey}`,
            'Content-Type': 'multipart/form-data',
          },
          encoding: 'utf8',
          body: formData,
        }).then((response) => {
      
          // Handle the response
          expect(response.status).to.eq(200);
          const text = new TextDecoder().decode(response.body);
           const json = JSON.parse(text);
           testcaseID = json.results[0].id;
           
          cy.log('ID:', testcaseID);
          cy.log("Json:" + json);
          cy.log("body:" + text);
        });
    });
  });

      it('Gettoken', () => {
        const endPoint = `${testData.endPointAPIToken}`;
         cy.request({
        method: 'GET',
        url: `${endPoint}`,
        headers: {
          'x-cyara-account-id': `${accountId}`,
          'Authorization':`${apiKey}`,
          'Content-Type': 'application/json'
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
        token = response.body.data.token;
        // Add more assertions based on your API response
      });
    });
    it('CreateSchedule', () => {
        const endPoint = 'schedule-type/schedule-types';
        const name = uniqueName(15);
        const requestBody = {
            "scheduleTypeName": "Schedule_" + accountId + name, // This is the unique name
            "frequency": 3,
            "schedules": [
              {
                "dayOfWeek": "Monday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
               {
                "dayOfWeek": "Tuesday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
               {
                "dayOfWeek": "Wednesday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
               {
                "dayOfWeek": "Thursday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
              {
                "dayOfWeek": "Friday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
              {
                "dayOfWeek": "Saturday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
              {
                "dayOfWeek": "Sunday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              }
            ],
            "isDefault": false
        };
          cy.request({
          method: 'POST',
          url: `${testData.baseURL}${endPoint}`,
          headers: {
            'x-cyara-authorizer-token': `${token}`,
            'x-cyara-account-id': `${accountId}`,
            'Authorization':`${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: requestBody
        }).then((response) => {
          expect(response.status).to.eq(200);
          const responseBody = response.body.data;
          scheduleName = responseBody.scheduleTypeName;
          scheduleTypeID = responseBody.scheduleTypeId;
          scheduleIDs = responseBody.schedules.map(schedule => schedule.scheduleId);

          // scheduleID = responseBody.schedules[0].scheduleId;
          // scheduleID1 = responseBody.schedules[1].scheduleId;
          // scheduleID2 = responseBody.schedules[2].scheduleId;
          cy.log(`response: ${responseBody}`);
         cy.log(`Schedule Name: ${scheduleName}`);
         cy.log(`Schedule ID: ${scheduleIDs[0]}`);
            cy.log(` Name: ${name}`);
          // Add more assertions based on your API response
        });
    });
    
    it('CreateContact', () => {
        const endPoint = 'contact-point/contact-points';
        const name = uniqueName(15);
        const requestBody = {
            "contactPoint": {
              "contactValue": generateNumber() + `${accountId}`, //+ "@cenext",
              "name": "Contact" + name + accountId,
             "countryId": 14,
              "locationId": 2,
         
              "timezoneId": 7
            },
            "tags": ["TAG:TAG1","TAG::TAG1","TAG-TAG1"
               ]
          }
          cy.request({
          method: 'POST',
          url: `${testData.baseURL}${endPoint}`,
          headers: {
            'x-cyara-authorizer-token': `${token}`,
            'x-cyara-account-id': `${accountId}`,
            'Authorization':`${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: requestBody
        }).then((response) => {
          expect(response.status).to.eq(200);
          const responseBody = response.body.data;
          contactPointId = responseBody;
          cy.log(`response: ${responseBody}`);
              
          // Add more assertions based on your API response
        });
  
    });
    it('GetContactPointID', () => {
        const endPoint = 'contact-point/contact-points/' + contactPointId;
         cy.request({
        method: 'GET',
        url: `${testData.baseURL}${endPoint}`,
        headers: {
          'x-cyara-authorizer-token': `${token}`,
          'x-cyara-account-id': `${accountId}`,
          'Authorization':`${apiKey}`,
          'Content-Type': 'application/json'
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
        contactValue = response.body.data.contactValue;
        // Add more assertions based on your API response
      });
    });

    it('CreateMonitor', () => {
        const endPoint = 'monitor/monitors';
        const name = uniqueName(15);
        const requestBody = {
            "name": "APIMonitor_" + accountId + name,
            "enabled": monitorEnabled,
            "contactPoints": [
              {
                "contactPointId": contactPointId,
                "contactValue": contactValue,
           //     "carriers": [
           //       {
          //          "countryCode": "AU",
           //         "country": "Australia",
                  //  "carrier": "Optus",
                  //  "state": "string",
                  //  "city": "Sydney",
                  //  "providerType": "Fixed Line"
           //       }
            //    ]
              }
            ],
            "testCasesIds": [
                testcaseID
            ],
            "scheduleTypes": [
              {
                "scheduleTypeId": scheduleTypeID,
                "frequency": 3,
                "scheduleTypeName": scheduleName,
                "schedules": [
                  {
                   // "scheduleId": scheduleID,
                   
                    "scheduleId":  scheduleIDs[0],
                    "dayOfWeek": "Monday",
                    "startTime": "01:00:00",
                    "endTime": "23:00:00"
                  }, 
                  {
                    "scheduleId":  scheduleIDs[1],
                "dayOfWeek": "Tuesday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
               {
                "scheduleId":  scheduleIDs[2],
                "dayOfWeek": "Wednesday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
               {
                "scheduleId":  scheduleIDs[3],
                "dayOfWeek": "Thursday",
                "startTime": "01:00:00",
                "endTime": "23:00:00"
              },
                   {
                    "scheduleId":  scheduleIDs[4],
                    "dayOfWeek": "Friday",
                    "startTime": "01:00:00",
                    "endTime": "23:00:00"
                  },
                  {
                    "scheduleId":  scheduleIDs[5],
                    "dayOfWeek": "Saturday",
                    "startTime": "01:00:00",
                    "endTime": "23:00:00"
                  },
                  {
                   "scheduleId":  scheduleIDs[6],
                    "dayOfWeek": "Sunday",
                    "startTime": "01:00:00",
                    "endTime": "23:00:00"
                  }
                ],
                "campaignId": 0,
                "testcaseIds": [
                    testcaseID
                ]
              }
            ],
            "useDefaultScheduleType": false
          }
          cy.request({
          method: 'POST',
          url: `${testData.baseURL}${endPoint}`,
          headers: {
            'x-cyara-authorizer-token': `${token}`,
            'x-cyara-account-id': `${accountId}`,
            'Authorization':`${apiKey}`,
            'Content-Type': 'application/json'
          },
          body: requestBody
        }).then((response) => {
          expect(response.status).to.eq(200);
          const responseBody = response.body.data;
          monitorId = responseBody.monitorId;
          campaignID = responseBody.scheduleTypes[0].campaignId;
          serviceID =responseBody.serviceGroupId;
          dashboardID =responseBody.dashboardId;
          cy.log(`response: ${campaignID}`);
          cy.log(`MonitorName: ${responseBody.monitorName}`);
          cy.log(`response: ${serviceID}`);
          // Add more assertions based on your API response
        });
  
    });

    it('GetCampaignAndCheck', () => {
      const endPoint = `${testData.endPointAccounts}` + accountId + '/campaigns/' + campaignID;       cy.request({
      method: 'GET',
      url: `${endPoint}`,
      headers: {
       
        'Authorization':`${apiKey}`,
        'Content-Type': 'application/json'
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
    //  contactValue = response.body.data.contactValue;
      // Add more assertions based on your API response
    });
  });

  it('GetDashboardAndCheck', () => {
   
    let endPoint = `${testData.endPointAccounts}` + accountId + '/dashboards/' + dashboardID + '/feed';       cy.request({
    method: 'GET',
    url: `${endPoint}`,
    headers: {
     
      'Authorization':`${apiKey}`,
      'Content-Type': 'application/json'
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
    response.body.services[0].categories
    expect(response.body.services[0].categories).to.have.length(4);
   const dashboardName = response.body.services[0].name;
   //serviceID = response.body.services[0].serviceId;
   cy.log ("DashboardName:" + dashboardName);
  });
    // Get dashboard parameters
    endPoint = `${testData.endPointAccounts}` + accountId + '/dashboards/' + dashboardID + '/parameters';
 //method: 'GET',
 cy.request({
  method: 'GET',
    url: `${endPoint}`,
    headers: {
     
      'Authorization':`${apiKey}`,
      'Content-Type': 'application/json'
    }
  }).then((response) => {
    expect(response.status).to.eq(200);
   const mttr = response.body.qualityParameters[0].mttr;
   const mos = response.body.qualityParameters[0].mos;
   cy.log ("MTTR:" + mttr);
   cy.log ("MOS:" + mos);

})
// Get dashboard service groups
endPoint = `${testData.endPointAccounts}` + accountId + '/dashboards/' + dashboardID + '/services/' + serviceID;
//method: 'GET',
cy.request({
 method: 'GET',
   url: `${endPoint}`,
   headers: {
    
     'Authorization':`${apiKey}`,
     'Content-Type': 'application/json'
   }
 }).then((response) => {
   expect(response.status).to.eq(200);
   expect(response.body.filterRule).to.be.eq("Parent.Result = 'InternalError' and Parent.Category = 'ErrorPreventingStart'");
   expect(response.body.testCases).length(1)
})


})

it('GetContactPointFilterAFter starting monitor', () => {
  const endPoint = 'contact-point/contact-points:filter';   
  const requestBody = {
    "contactPointIds": [
      `${contactPointId}`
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
    'Authorization':`${apiKey}`,
    'Content-Type': 'application/json'
  },
  body: requestBody
}).then((response) => {
  expect(response.status).to.eq(200);
  cy.log(response.body.data)
  expect(response.body.data.contactPoints[0].uptime).to.be.eq(0)
  expect(response.body.data.contactPoints[0].totalCount).to.be.eq(1)
  
  const incidentTrendlineList = response.body.data.contactPoints[0].incidentTrendlineList;
  const totalCount = incidentTrendlineList.length;
  cy.log("incidentlist" + incidentTrendlineList + "total count" + totalCount)
  // if create monitor enabled is true then change below to true
  expect(response.body.data.contactPoints[0].monitored).to.be.eq(monitorEnabled)
 cy.log(`${testData.basePortalURL}` + accountId )  
});
});
});