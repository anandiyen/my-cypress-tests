describe('Authenticated API Testing with Cypress', () => {
    before(() => {
      // Set the token in Cypress environment variables
      Cypress.env('Authorization', 'ApiKey 2823f129e42c43d083ecdaa1f7c419f0:oCq0IesTQP9BcH1CbvuYtgMlV9Yv1vSEpEchxZbL8dg=');
    });
  
    it('GET Users', () => {
      cy.request({
        method: 'GET',
        url: 'https://qa.resolveax.cyara.com/api/public/v1.0/users',
        headers: {
          Authorization: `${Cypress.env('Authorization')}`
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.headers).to.have.property('content-type', 'application/json; charset=utf-8');
      });
    });
  });
  