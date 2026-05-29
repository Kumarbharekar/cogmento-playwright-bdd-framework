// Generated from: features\cogmento.feature
import { test } from "../../fixtures/GlobalFixture.js";

test.describe('Test Cogmento Application', () => {

  test.beforeEach('Background', async ({ Given, When, And, basePage, loginPage, page }, testInfo) => { if (testInfo.error) return;
    await Given('user is on login page', null, { basePage, page }); 
    await When('user enter valid username and password', null, { loginPage, page }); 
    await And('user click on login button', null, { loginPage }); 
  });
  
  test('Validate create new contact functionality', async ({ When, Then, And, basePage, contactPage }) => { 
    await When('user click on contact link', null, { contactPage }); 
    await And('user click on create button', null, { contactPage }); 
    await And('user enter firstname and lastname', null, { contactPage }); 
    await And('user click on save button', null, { contactPage }); 
    await Then('user should be on created contact page', null, { basePage, contactPage }); 
  });

  test('Validate create new deals functionality', async ({ When, And, basePage, dealsPage }) => { 
    await When('user click on deals link', null, { dealsPage }); 
    await And('user click on deals create button', null, { dealsPage }); 
    await And('user enter title and description', null, { dealsPage }); 
    await And('user click on deals save button', null, { basePage, dealsPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\cogmento.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":8,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user is on login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user enter valid username and password","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user click on login button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When user click on contact link","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"And user click on create button","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"And user enter firstname and lastname","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And user click on save button","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then user should be on created contact page","stepMatchArguments":[]}]},
  {"pwTestLine":20,"pickleLine":16,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user is on login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user enter valid username and password","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user click on login button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"When user click on deals link","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"And user click on deals create button","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And user enter title and description","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And user click on deals save button","stepMatchArguments":[]}]},
]; // bdd-data-end