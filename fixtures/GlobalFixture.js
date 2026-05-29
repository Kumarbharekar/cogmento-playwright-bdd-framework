const { test } = require('playwright-bdd');
const { BasePage } = require('../pages/BasePage.js');
const { LoginPage } = require('../pages/LoginPage.js');
const { ContactPage } =require('../pages/ContactPage.js');
import { createBdd } from 'playwright-bdd';
import { DealsPage } from '../pages/DealsPage.js';



exports.test = test.extend({

    basePage : async({page}, use) =>{
        await use(new BasePage(page));
    },

    loginPage : async ({page}, use) =>{
        await use(new LoginPage(page));
    },

    contactPage : async ({page}, use)=>{

        await use(new ContactPage(page));
    },
    dealsPage : async ({page}, use)=>{
        await use(new DealsPage(page))
    }
});


export const {Given, When, Then} = createBdd(test);


