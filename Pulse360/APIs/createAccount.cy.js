import { getApiKey, authenticateAndGetApiKey } from "../../Pulse360/commonFunctions";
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
      "recognitionPool": "",
      "transcriptionSpeaker": {
        "name": "English-Australian, Karen",
        "recognitionLanguage": {
          "code": "en-AU",
          "description": "English-Australian, Karen"
        }
      },
      "mos": true,
      "outbound": true,
      "outboundWhitelist": ["9000..99"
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

    it('CreatePlan Outbound', () => {
       const endPoint = `${testData.endPointAccounts}` + accountId + '/plans';
        const Edate = new Date(testData.endDate);
        Edate.setDate(Edate.getDate() - 1);
       const requestBody = {
      "name": "OutboundPlan" + `${accountName}`, 
      "startDate": `${testData.startDate}`, 
    //  "endDate": `${testData.endDate}`, 
      "endDate" : `${Edate.toISOString()}`,
      "minimumFrequency":1,
      "settings":{"premium":false,"inCountryEnabled":false,"maximumAps":10.0},
      "note":"Outbound Plan","channel":"Voice","type":"Outbound","concurrency":5,"notificationEmails":[]
          }
  
          // add code to create output plan also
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
   
    it('CreatePlan Pulse', () => {
        const endPoint = `${testData.endPointAccounts}` + accountId + '/plans';
        const Edate = new Date(testData.endDate);
        Edate.setDate(Edate.getDate() - 1);
       const requestBody = {
      "name": "PulsePlan"+ `${accountName}`, 
      "startDate": `${testData.startDate}`, 
    //  "endDate": `${testData.endDate}`, 
      "endDate" : `${Edate.toISOString()}`,
      "minimumFrequency":1,
      "settings":{"premium":false,"inCountryEnabled":false,"maximumAps":10.0},
      "note":"Pulse Plan","channel":"Voice","type":"Pulse","concurrency":1,"notificationEmails":[]
          }
  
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
    })
