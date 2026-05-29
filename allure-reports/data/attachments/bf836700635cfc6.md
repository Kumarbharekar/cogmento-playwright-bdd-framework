# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\cogmento.feature.spec.js >> Test Cogmento Application >> Validate create new contact functionality
- Location: .features-gen\features\cogmento.feature.spec.js:12:7

# Error details

```
TypeError: Cannot read properties of undefined (reading 'captureCreatedContactName')
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e4]:
    - generic [ref=e6]:
      - generic [ref=e8]:
        - generic: 
        - textbox "Email" [ref=e9]: prafulp1010@gmail.com
      - generic [ref=e11]:
        - generic: 
        - textbox "Password" [ref=e12]: Pr@ful0812
      - generic [ref=e13] [cursor=pointer]: Login
    - generic [ref=e14]:
      - iframe [ref=e18]:
        - button "Sign in with Google. Opens in new tab" [ref=f2e3] [cursor=pointer]:
          - generic [ref=f2e5]:
            - img [ref=f2e7]
            - generic [ref=f2e14]: Sign in with Google
      - img [ref=e20] [cursor=pointer]
      - button "Signin with apple ID" [ref=e29] [cursor=pointer]:
        - img [ref=e30]
        - text: Sign in with Apple
    - link "Forgot your password?" [ref=e35] [cursor=pointer]:
      - /url: https://register.freecrm.com/password/reset/request/?lang=en-GB
    - generic [ref=e36]:
      - text: No Account? Registration takes only a few seconds
      - link "Sign Up" [ref=e37] [cursor=pointer]:
        - /url: https://register.freecrm.com/register?lang=en-GB
  - img [ref=e40] [cursor=pointer]
```

# Test source

```ts
  1  | const { test } = require('playwright-bdd');
  2  | import { createBdd } from 'playwright-bdd';
  3  | const {Given, When, Then } = createBdd(test);
  4  | 
  5  | const {ContactPage} = require('../pages/ContactPage.js');
  6  | 
  7  | 
  8  | let contactPage;
  9  | 
  10 | When('user click on contact link', async ({page}) => {
  11 | 
  12 |     contactPage = new ContactPage(page);
  13 |     
  14 |     await contactPage.clickOnContactLink();
  15 | 
  16 | });
  17 | 
  18 | When('user click on create button', async ({page}) => {
  19 |   
  20 |     await contactPage.clickOnCreateButton();
  21 | });
  22 | 
  23 | When('user enter firstname and lastname', async ({page}) => {
  24 |     
  25 |     await contactPage.enterFirstNameAndLastName("Sonali", "Shinde");
  26 | 
  27 | });
  28 | 
  29 | When('user click on save button', async ({}) => {
  30 | 
  31 |     await contactPage.clickOnSaveButton();
  32 |     
  33 | });
  34 | 
  35 | 
  36 | Then('user should be on created contact page', async ({}) => {
  37 |     
> 38 |     const createdName = await contactPage.captureCreatedContactName();
     |                                           ^ TypeError: Cannot read properties of undefined (reading 'captureCreatedContactName')
  39 | 
  40 |     await expect(createdName).toBeVisible();
  41 | 
  42 | 
  43 | });
  44 | 
```