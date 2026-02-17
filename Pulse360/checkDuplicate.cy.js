import { getApiKey, authenticateAndGetApiKey} from "../Pulse360/apiUtils";
import { uniqueName, uniqueNumber} from "../Pulse360/uniqueUtils";
describe("API Test with Reusable Function", () => {
  let token;  //= 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzMTAzNzJmMS02MTA5LTQyZjUtYmY2OS0yYTI0ZWUyYzJkYmEiLCJuYW1laWQiOiIzMTAzNzJmMS02MTA5LTQyZjUtYmY2OS0yYTI0ZWUyYzJkYmEiLCJuYW1lIjoicGxhdGZvcm0udXNlciIsInJvbGUiOlsiQmlsbGluZyIsIlBsYXRmb3JtVXNlckFkbWluIiwiUUFBbmFseXN0IiwiQWRtaW4iLCJPcGVyYXRpb25zRW5naW5lZXIiLCJCb3RpdW1UZXN0TWFuYWdlciIsIkJvdGl1bUFkbWluIiwiRGFzaGJvYXJkQWRtaW4iLCJFeGVjdXRpdmVEYXNoYm9hcmQiLCJDQ01SZXBvcnRpbmciLCJEZXZlbG9wbWVudEVuZ2luZWVyIiwiTGl2ZVZRQWdlbnRBZG1pbiIsIk1hcmtldGluZyIsIk9wZXJhdGlvbnNMZWFkIiwiRGV2ZWxvcG1lbnRMZWFkIiwiQnVzaW5lc3NBbmFseXN0IiwiUGxhdGZvcm1Vc2VyIiwiQm90aXVtR3Vlc3QiLCJMaXZlVlFBZG1pbiIsIlVzZXJBZG1pbiIsIlFBTGVhZCIsIkxpdmVWUVNlY09wcyIsIlFBRW5naW5lZXIiLCJDQ01BZG1pbiIsIkJvdGl1bVRlc3RlciIsIkJ1c2luZXNzRXhlY3V0aXZlIiwiTGl2ZVZRUmVwb3J0aW5nIiwiUmVwb3J0aW5nIiwiUGxhdGZvcm1BZG1pbiIsIkxpdmVWUUFnZW50Q29udHJvbCJdLCJhY2NvdW50cyI6IioiLCJhY2NvdW50LWd1aWRzIjoiKiIsIm5iZiI6MTc0Mjg4MTI1MCwiZXhwIjoxNzQyOTY3NjUwLCJpYXQiOjE3NDI4ODEyNTAsImlzcyI6IkN5YXJhQXV0aG9yaXplciIsImF1ZCI6IkN5YXJhTWljcm9zZXJ2aWNlcyJ9.EnxBmp5PosaZo0il8bWo-HFvHqVmwG2nk8zmmC-KnW0';
  let apiKey; // = 'ApiKey 947d4e17405b4f81a2927b21e5042c26:zg934NJDPpl12rgm5pM3/BAffqjRh/sVfXgQRw4QSZ8='
  let  accountId=9777;
  const baseURL = 'https://alb.phoenix.cyara-qa.com/';
  let scheduleTypeID;
  let scheduleID;
  let scheduleName;
  let contactPointID;
  let contactValue;
  let monitorId;
  let testcaseID ;
  let campaignID;
  let dashboardID;
  let serviceID;
  let accountName ;
  let startDate = '2025-03-24T02:13:15.261Z';
  let endDate = '2029-02-24T02:13:15.261Z';
    it("should authenticate and get a dynamic API key", () => {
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

        it.skip('CreateSchedule', () => {
       
          const endPoint = 'schedule-type/schedule-types';
          const name = uniqueName(15);
          cy.log("name", name)
          const requestBody = {
              "scheduleTypeName": "Schedule_1" + accountId + name, // This is the unique name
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
            body: requestBody
          }).then((response) => {
            expect(response.status).to.eq(200);
            const responseBody = response.body.data;
            scheduleName = responseBody.scheduleTypeName;
            scheduleTypeID = responseBody.scheduleTypeId;
            scheduleID = responseBody.schedules[0].scheduleId;
            cy.log(`response: ${responseBody}`);
           cy.log(`Schedule Name: ${scheduleName}`);
           cy.log(`Schedule ID: ${scheduleID}`);
              cy.log(` Name: ${name}`);
          });
      
        
      });
      
      it('Create Schedule and Check Duplicate', () => {
        const endPoint = 'schedule-type/schedule-types';
        let name = "SCHedule_" + accountId + uniqueName(15);
        cy.log("name", name)
        const requestBody = {
            "scheduleTypeName": name, // This is the unique name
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
          scheduleName = response.body.data.scheduleTypeName;
        });
    
        // Second request - should fail due to duplicate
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

          // lower case
          name = name.toLowerCase()
          const requestBody = {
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
          cy.log("response", response.body.errors[0].code.code)

          expect(response.status).to.eq(422); 
          expect(response.body.errors[0].code.code).to.include('SCHEDULE_TYPE_CAN_NOT_BE_CREATED_DUPLICATE_NAME'); 
        // scheduleName = response.body.data.scheduleTypeName;
             // Upper case
             name = name.toUpperCase()
             const requestBody = {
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
            cy.log("response", response.body.errors[0].code.code)

            expect(response.status).to.eq(422); 
            expect(response.body.errors[0].code.code).to.include('SCHEDULE_TYPE_CAN_NOT_BE_CREATED_DUPLICATE_NAME'); 
           
            // With wild card Schedule name say schedule should allow to created this but its not allowing to create CP-52101
          name = "schedule"
          const requestBody = {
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
          cy.log("response", response.body.errors[0].code.code)

          expect(response.status).to.eq(422); 
          cy.log("This should fail but passing should be 200 and create schedule")
          expect(response.body.errors[0].code.code).to.include('SCHEDULE_TYPE_CAN_NOT_BE_CREATED_DUPLICATE_NAME'); 
             });
            })
        });
      });
    })
      it('Create Contact Point and Check Duplicate', () => {
        let name = uniqueName(15);
        let contactValue =uniqueNumber() + accountId + "@cENext"
        const requestBody = {
          "contactPoint": {
            "contactValue": contactValue,
            "name": "Contact" + name + accountId,
           "countryId": 14,
            "locationId": 2,
            "carrierId": 2,
            "timezoneId": 7
          },
          "tags": ["TAG:TAG1","TAG::TAG1","TAG-TAG1"
             ]
        }
        let endPoint = 'contact-point/contact-points';
               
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
          expect(response.status).to.eq(200); // Expect success
          contactPointID = response.body.data;
      /*     cy.log("contact id", contactPointID)
       
        });
        cy.log("contact 2nd" ,contactPointID) */
        // Second request - should fail due to duplicate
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
          cy.log("status", response.status)

          expect(response.status).to.eq(400); 
          expect(response.body.errors[0].code.code).to.include('CONTACT_POINT_DUPLICATE_CREATE_ERROR'); 
   

          // check duplicate with lower case
          contactValue = contactValue.toLowerCase()
        const requestBody = {
          "contactPoint": {
            "contactValue": contactValue,
            "name": "Contact" + name + accountId,
           "countryId": 14,
            "locationId": 2,
            "carrierId": 2,
            "timezoneId": 7
          },
          "tags": ["TAG:TAG1","TAG::TAG1","TAG-TAG1"
             ]
        }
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
            cy.log("contact value", contactValue)
  
            expect(response.status).to.eq(400); 
            expect(response.body.errors[0].code.code).to.include('CONTACT_POINT_DUPLICATE_CREATE_ERROR'); 
             // check duplicate with lower case
          contactValue = contactValue.toUpperCase()
          const requestBody = {
            "contactPoint": {
              "contactValue": contactValue,
              "name": "Contact" + name + accountId,
             "countryId": 14,
              "locationId": 2,
              "carrierId": 2,
              "timezoneId": 7
            },
            "tags": ["TAG:TAG1","TAG::TAG1","TAG-TAG1"
               ]
          }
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
              cy.log("contact value", contactValue)
    
              expect(response.status).to.eq(400); 
              expect(response.body.errors[0].code.code).to.include('CONTACT_POINT_DUPLICATE_CREATE_ERROR'); 
cy.log("contact id before delete", contactPointID)
         // Thied request - should delete
         cy.request({
          method: 'DELETE',
            url: `${baseURL}${endPoint}` + '/' +`${contactPointID}`,
            headers: {
              'x-cyara-authorizer-token': `${token}`,
              'x-cyara-account-id': `${accountId}`,
              'Authorization':`${apiKey}`,
              'Content-Type': 'application/json'
              
            },
            failOnStatusCode: false,
            body: requestBody
        }).then((response) => {
         cy.log("status", response.status)
         cy.log("Deleted contact:", contactValue)
         cy.log("response:", response.body.data.isDeleted)
       
          expect(response.status).to.eq(200); 
         expect(response.body.data.isDeleted).to.be.true; 
        });
      });
    })
  })
         })
        })
      })
