import myFunctions from '../../support/functions/commonfunctions'
import {login} from '../../support/pageObjects/loginPage';
import {dashboard} from '../../support/pageObjects/dashboardPage'
describe('Test', function () {
    const getunique = new myFunctions()
it('Unique IDs Test', () => {
    console.log("UniqueNumber" + getunique.getUniqueNumber())
    console.log("Random String" + generate_random_string(6))
    console.log("Random Number" + generate_random_number())
     const uniqueSeed = Date.now().toString();
     const getDID = () => Cypress._.random(0, 1e6)
     const getDateID = getDID()
     console.log("Another Random Number 6 Digit" + getDateID)
  });
})

it.only('serviceNowlogin', () => {
  cy.visit('https://dev68949.service-now.com')
// cy.get('#user-name').type("admin")
// cy.get('#user-password').type("SR8lzNeNLo1a")
// cy.get('#sysverb_login').click()

})


it('Login', () => {
    cy.visit(Cypress.env('cyURLVQ'));
    login.usernameTextBox().type(Cypress.env("cyOLUser"))
    login.passwordTextBox().type(Cypress.env("cyPassword"))
    login.loginButton()
    dashboard.dashboardPageTitle().should('contain', 'Dashboard')
    cy.GotoSettingsPage()
    //cy.get('.slider>.slider-marker>path')
    cy.get('.dxrs-range-selector-elements')
   
    .then(elem => {
      let score = elem.attr("x");
      let score1 = elem.attr("y");
      cy.log(score);
      cy.log(score1);
       })

    cy.get('g.slider:nth-child(2)')
   
    .then(elem => {
      let score = elem.attr("transform");
      let score1 = elem.attr("d");
      cy.log(score);
      cy.log(score1);
       })

       cy.get('g.slider:nth-child(3)')
   
    .then(elem => {
      let score = elem.attr("transform");
      let score1 = elem.attr("d");
      cy.log(score);
      cy.log(score1);
       })
       cy.get('g.slider:nth-child(3)').should('have.attr', 'transform')
        cy.get('g.slider:nth-child(3)')
        .invoke('attr','transform','translate(50,23)')
        .trigger('change')
cy.get('dx-scroll-view > div.dx-scrollable-wrapper > div > div.dx-scrollable-content > div.dx-scrollview-content > div > mat-card:nth-child(1) > mat-card-content> dx-range-selector > svg > g.dxrs-slidersContainer > g:nth-child(2) > g > text').should('have.text','3')
cy.get('dx-scroll-view > div.dx-scrollable-wrapper > div > div.dx-scrollable-content > div.dx-scrollview-content > div > mat-card:nth-child(1) > mat-card-content> dx-range-selector > svg > g.dxrs-slidersContainer > g:nth-child(3) > g > text').should('have.text','4')
       //g.slider:nth-child(4) > path:nth-child(1)
       //cy.get('g.slider:nth-child(4) > path').should('have.attr', 'style').should('contain', 'transform: translate(0%, 0px)')

 //   cy.get('[transform="translate(59,23)"] > .slider-marker > .slider-marker-tracker')
  //  cy.get('g.slider:nth-child(5) > g:nth-child(2) > rect')
    //.should('have.attr', 'transform').should('contain', 'transform: translate(-16, 0)')

  
  });
  it('GetTeamsWithNoRoles401', () => {
    cy.request({
      method: 'GET',
      url: 'https://livevq-dev.cyaraportal.com/api/teams/get-all',
      failOnStatusCode: false
    })
  //  cy.request('https://livevq-dev.cyaraportal.com/api/teams/get-all',{failOnStatusCode: false})
      .then((response) => {
      console.log(response)
           expect(response.headers).has.property('content-type', 'text/plain');
           expect(response.status).to.eq(401)
           expect(response.statusText).to.eq("Unauthorized")
   })
 })

function generate_random_string(string_length) {
    let random_string = '';
    let random_ascii;
    for(let i = 0; i < string_length; i++) {
        random_ascii = Math.floor((Math.random() * 25) + 97);
        random_string += String.fromCharCode(random_ascii)
    }
    return random_string
 }
 function generate_random_number() {
   const random_number =`${Math.floor(Math.random() * 10000000000000)}`
    return random_number
 }

 // Cannot get cookies if HttpOnly flag is set to true in browser
 function getCookieJS(cname) {
  var name = cname + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var ca = decodedCookie.split(';');
  for(var i = 0; i <ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == ' ') {
      c = c.substring(1);
    }
    if (c.indexOf(name) == 0) {
      return c.substring(name.length, c.length);
    }
  }
  return "";
}