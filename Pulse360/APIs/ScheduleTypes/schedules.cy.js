import { getApiKey, authenticateAndGetApiKey} from "../../../Pulse360/apiUtils";
//import { uniqueName, uniqueNumber,getApiKey, authenticateAndGetApiKey} from "../../../Pulse360/commonFunctions";
describe("API Test with Reusable Function", () => {
  let token;  //= 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzMTAzNzJmMS02MTA5LTQyZjUtYmY2OS0yYTI0ZWUyYzJkYmEiLCJuYW1laWQiOiIzMTAzNzJmMS02MTA5LTQyZjUtYmY2OS0yYTI0ZWUyYzJkYmEiLCJuYW1lIjoicGxhdGZvcm0udXNlciIsInJvbGUiOlsiQmlsbGluZyIsIlBsYXRmb3JtVXNlckFkbWluIiwiUUFBbmFseXN0IiwiQWRtaW4iLCJPcGVyYXRpb25zRW5naW5lZXIiLCJCb3RpdW1UZXN0TWFuYWdlciIsIkJvdGl1bUFkbWluIiwiRGFzaGJvYXJkQWRtaW4iLCJFeGVjdXRpdmVEYXNoYm9hcmQiLCJDQ01SZXBvcnRpbmciLCJEZXZlbG9wbWVudEVuZ2luZWVyIiwiTGl2ZVZRQWdlbnRBZG1pbiIsIk1hcmtldGluZyIsIk9wZXJhdGlvbnNMZWFkIiwiRGV2ZWxvcG1lbnRMZWFkIiwiQnVzaW5lc3NBbmFseXN0IiwiUGxhdGZvcm1Vc2VyIiwiQm90aXVtR3Vlc3QiLCJMaXZlVlFBZG1pbiIsIlVzZXJBZG1pbiIsIlFBTGVhZCIsIkxpdmVWUVNlY09wcyIsIlFBRW5naW5lZXIiLCJDQ01BZG1pbiIsIkJvdGl1bVRlc3RlciIsIkJ1c2luZXNzRXhlY3V0aXZlIiwiTGl2ZVZRUmVwb3J0aW5nIiwiUmVwb3J0aW5nIiwiUGxhdGZvcm1BZG1pbiIsIkxpdmVWUUFnZW50Q29udHJvbCJdLCJhY2NvdW50cyI6IioiLCJhY2NvdW50LWd1aWRzIjoiKiIsIm5iZiI6MTc0Mjg4MTI1MCwiZXhwIjoxNzQyOTY3NjUwLCJpYXQiOjE3NDI4ODEyNTAsImlzcyI6IkN5YXJhQXV0aG9yaXplciIsImF1ZCI6IkN5YXJhTWljcm9zZXJ2aWNlcyJ9.EnxBmp5PosaZo0il8bWo-HFvHqVmwG2nk8zmmC-KnW0';
  let apiKey; // = 'ApiKey 947d4e17405b4f81a2927b21e5042c26:zg934NJDPpl12rgm5pM3/BAffqjRh/sVfXgQRw4QSZ8='
  let  accountId=9777;
  const baseURL = 'https://alb.phoenix.cyara-qa.com/';
  let scheduleTypeID;
  let scheduleID;
  let scheduleName;
  
    it("Get Token", () => {
          authenticateAndGetApiKey().then((apiKey1) => {
          apiKey = apiKey1;
          cy.request({
            method: "GET",
            url: `https://api.phoenix.cyara-qa.com/token`,
            headers: {
              'x-cyara-account-id': `${accountId}`,
              'Authorization':`${apiKey}`,
              'Content-Type': 'application/json'
            }
          }).then((response) => {
            expect(response.status).to.eq(200);
            token = response.body.data.token;
            cy.log(`Token: ${token}`);
            cy.log(`APIKey: ${apiKey}`);
              });
            });
        });

        it('All Schedules APIs', () => {
               let endPoint = 'schedule-type/schedule-types';
               let name = "Schedule_" + accountId + uniqueName(15);
               cy.log("name", name)
               let requestBody = {
                   "scheduleTypeName": name, 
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
                   url: `${baseURL}${endPoint}`,
                   headers: {
                     'x-cyara-authorizer-token': `${token}`,
                     'x-cyara-account-id': `${accountId}`,
                     'Authorization':`${apiKey}`,
                     'Content-Type': 'application/json'
                   },
                   failOnStatusCode: false,
                   body: requestBody
               }).then((response) => {
                 expect(response.status).to.eq(200);
                 scheduleTypeID = response.body.data.scheduleTypeId;
                 scheduleName = response.body.data.scheduleTypeName;
                 cy.log ("Schedule ID", scheduleTypeID)
                 cy.log ("Schedule Name", scheduleName)

                 //duplicate
                 cy.request({
                    method: 'POST',
                      url: `${baseURL}${endPoint}`,
                      headers: {
                        'x-cyara-authorizer-token': `${token}`,
                        'x-cyara-account-id': `${accountId}`,
                        'Authorization':`${apiKey}`,
                        'Content-Type': 'application/json'
             
                      },
                      failOnStatusCode: false,
                      body: requestBody
                  }).then((response) => {
                    cy.log("response", response.body.errors[0].code.code)
          
                    expect(response.status).to.eq(422); 
                    expect(response.body.errors[0].code.code).to.include('SCHEDULE_TYPE_CAN_NOT_BE_CREATED_DUPLICATE_NAME'); 
   
                cy.log ("GEt all Schedule")
               cy.request({
                method: 'GET',
                  url: `${baseURL}${endPoint}`,
                  headers: {
                    'x-cyara-authorizer-token': `${token}`,
                    'x-cyara-account-id': `${accountId}`,
                    'Authorization':`${apiKey}`,
                    'Content-Type': 'application/json'
                  },
                  failOnStatusCode: false,
                  body: requestBody
              }).then((response) => {
                expect(response.status).to.eq(200);
          
              cy.log ("Schedule ID when needed", scheduleTypeID)
              cy.log ("GEt Schedule by ID")
               endPoint = 'schedule-type/schedule-types' + '/' + scheduleTypeID;
               cy.request({
                method: 'GET',
                  url: `${baseURL}${endPoint}`,
                  headers: {
                    'x-cyara-authorizer-token': `${token}`,
                    'x-cyara-account-id': `${accountId}`,
                    'Authorization':`${apiKey}`,
                    'Content-Type': 'application/json'
                  },
                  failOnStatusCode: false,
                  body: requestBody
              }).then((response) => {
                expect(response.status).to.eq(200);
             
                cy.log ("Check duplicate schedule")
              
             
               cy.log ("update Schedule")
                 // update schedule
                 requestBody = {
                   "scheduleTypeName": scheduleName + "Updated", 
                   "frequency": 1000,
                   "schedules": [
                     {
                       "dayOfWeek": "Sunday",
                       "startTime": "08:00:00",
                       "endTime": "09:00:00"
                     }
                   ],
                   "isDefault": false
               };
               cy.request({
                   method: 'PUT',
                     url: `${baseURL}${endPoint}`,
                     headers: {
                       'x-cyara-authorizer-token': `${token}`,
                       'x-cyara-account-id': `${accountId}`,
                       'Authorization':`${apiKey}`,
                       'Content-Type': 'application/json'
                       
                     },
                     failOnStatusCode: false,
                     body: requestBody
                 }).then((response) => {
                   expect(response.status).to.eq(200);
                   expect(response.body.data.scheduleTypeName).to.include(scheduleName + "Updated");
                   scheduleName =response.body.data.scheduleTypeName
                   expect(response.body.data.frequency).to.eq(1000);
                   expect(response.body.data.schedules[0].dayOfWeek).to.include('Sunday');
                
                   // filter 
                   cy.log("Filter schedule")
                   endPoint = 'schedule-type/schedule-types:filter';
                   requestBody={
                    "searchText": scheduleName,
                    "searchColumn": "ScheduleTypeName",
                    "offset": 0,
                    "limit": 0,
                    "sortBy": [
                      {
                        "column": "ScheduleTypeName",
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
                  };
                  cy.request({
                    method: 'POST',
                      url: `${baseURL}${endPoint}`,
                      headers: {
                        'x-cyara-authorizer-token': `${token}`,
                        'x-cyara-account-id': `${accountId}`,
                        'Authorization':`${apiKey}`,
                        'Content-Type': 'application/json'
                        
                      },
                      failOnStatusCode: false,
                      body: requestBody
                  }).then((response) => {
                    expect(response.status).to.eq(200);
              
                    // delete schedule
                     cy.log ("delete schedule")
                     endPoint = 'schedule-type/schedule-types' + '/' + scheduleTypeID;
                     cy.request({
                        method: 'DELETE',
                          url: `${baseURL}${endPoint}`,
                          headers: {
                            'x-cyara-authorizer-token': `${token}`,
                            'x-cyara-account-id': `${accountId}`,
                            'Authorization':`${apiKey}`,
                            'Content-Type': 'application/json'
                            
                          },
                          failOnStatusCode: false,
                          body: requestBody
                      }).then((response) => {
                       cy.log("status", response.body)
                       cy.log("Deleted Schedule:", scheduleName)
                       expect(response.status).to.eq(200); 
              
                       cy.log ("Delete Schedule which is already deleted")
               endPoint = 'schedule-type/schedule-types' + '/' + scheduleTypeID;
               cy.request({
                method: 'DELETE',
                  url: `${baseURL}${endPoint}`,
                  headers: {
                    'x-cyara-authorizer-token': `${token}`,
                    'x-cyara-account-id': `${accountId}`,
                    'Authorization':`${apiKey}`,
                    'Content-Type': 'application/json'
                  },
                  failOnStatusCode: false,
                  body: requestBody
              }).then((response) => {
                expect(response.status).to.eq(404);
                expect(response.body.data).to.be.false;
              })
                      })
                      })
               });
            });
        });
    });
});
     });
    })