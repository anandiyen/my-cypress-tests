
import { pulse360Page } from '../../../support/pageObjects/pulse360Page'
import { contactpoint } from '../../../support/pageObjects/contactpointPage';
import { selectKendoDropdownItem,errorMessages, uniqueName, uniqueNumber} from '../../Pulse360/commonFunctions';

describe('All Field Validations', function () {
  Cypress.on('uncaught:exception', (err, runnable) => {
    return false;
  });

  it('All Controls in Schedule Type screen', () => {
   
    const { validationMessage,saveButton,cancelButton,Breadcrumb,pageTitle,cardTitle,gridPageViewPageSizeLabel,gotoContactPointsPage, appbarAccountName,rootBreadcrumb,AccountTime,searchLabel,search,refresh,gridColumnHeader } = pulse360Page;
    const { Channel,TagsAddPlus,importContactPoints,toggleButtonMenu,scanForContactPoints,labelVoice,labelTags,labelTimezone,labelChannel,Country,Location,Carrier,Timezone,Tags,AddNewContactPoint, NumberInput, NameInput, saveContactPoint,labelName,labelNumber,labelCountry,labelLocation,labelCarrier } = contactpoint;
    cy.CyaraLogin();
    gotoContactPointsPage();
    appbarAccountName().should('contain', 'Account')
    AddNewContactPoint().should('exist')
    rootBreadcrumb().should('contain', 'Contact Points')
    AccountTime().should('exist')
    searchLabel().should('contain', 'Search')
    search().should('exist')
    refresh().should('exist')
    gridColumnHeader().should('contain', 'Contact')
    gridColumnHeader().should('contain', 'Channel')
    gridColumnHeader().should('contain', 'Country')
    gridColumnHeader().should('contain', 'Incident trendline')
    gridColumnHeader().should('contain', 'Uptime last 30 days')
    gridColumnHeader().should('contain', 'Tags')
    gridColumnHeader().should('contain', 'Monitoring')

    gridPageViewPageSizeLabel().should('exist')
    AddNewContactPoint().should('exist')
    toggleButtonMenu().click()
    scanForContactPoints().should('exist')
    importContactPoints().should('exist')
    AddNewContactPoint().click()
    pageTitle().should('contain', 'Add New Contact Point')
    selectKendoDropdownItem(Country, 'United Kingdom')
    selectKendoDropdownItem(Location, 'London')
    selectKendoDropdownItem(Carrier, 'EE - Mobile')
    selectKendoDropdownItem(Timezone, '(UTC+00:00) London')
    selectKendoDropdownItem(Channel,'Voice')
    appbarAccountName().should('contain', 'Account')
    Breadcrumb().should('contain', 'Contact Point LibraryAdd New Contact Point')
    cardTitle().should('contain', 'Contact Point Details')
    labelChannel().should('exist')
    labelName().should('exist')
    labelNumber().should('exist')
    labelCountry().should('exist')
    labelLocation().should('exist')
    labelCarrier().should('exist')
    labelTimezone().should('exist')
    labelTags().should('exist')
    NumberInput().should('exist')
    NameInput().should('exist')
    Channel().should('exist')
    Country().should('exist')
    Location().should('exist')  
    Carrier().should('exist')
    Timezone().should('exist')
    Tags().should('exist')
    Tags().type('TAG121:TAGValue')
    TagsAddPlus().click()
        
   
    
  })
})