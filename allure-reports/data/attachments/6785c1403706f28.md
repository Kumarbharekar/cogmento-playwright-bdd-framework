# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\cogmento.feature.spec.js >> Test Cogmento Application >> Validate create new contact functionality
- Location: .features-gen\features\cogmento.feature.spec.js:12:7

# Error details

```
ReferenceError: locator is not defined
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - generic [ref=e4]:
      - link " Home" [ref=e6] [cursor=pointer]:
        - /url: /home
        - generic [ref=e7]: 
        - text: Home
      - generic [ref=e8]:
        - link " Calendar" [ref=e9] [cursor=pointer]:
          - /url: /calendar
          - generic [ref=e10]: 
          - text: Calendar
        - button [ref=e11] [cursor=pointer]:
          - generic [ref=e12]: 
      - generic [ref=e13]:
        - link " Contacts" [ref=e14] [cursor=pointer]:
          - /url: /contacts
          - generic [ref=e15]: 
          - text: Contacts
        - button [ref=e16] [cursor=pointer]:
          - generic [ref=e17]: 
      - generic [ref=e18]:
        - link " Companies" [ref=e19] [cursor=pointer]:
          - /url: /companies
          - generic [ref=e20]: 
          - text: Companies
        - button [ref=e21] [cursor=pointer]:
          - generic [ref=e22]: 
      - generic [ref=e23]:
        - link " Deals" [ref=e24] [cursor=pointer]:
          - /url: /deals
          - generic [ref=e25]: 
          - text: Deals
        - button [ref=e26] [cursor=pointer]:
          - generic [ref=e27]: 
      - generic [ref=e28]:
        - link " Tasks" [ref=e29] [cursor=pointer]:
          - /url: /tasks
          - generic [ref=e30]: 
          - text: Tasks
        - button [ref=e31] [cursor=pointer]:
          - generic [ref=e32]: 
      - generic [ref=e33]:
        - link " Cases" [ref=e34] [cursor=pointer]:
          - /url: /cases
          - generic [ref=e35]: 
          - text: Cases
        - button [ref=e36] [cursor=pointer]:
          - generic [ref=e37]: 
      - generic [ref=e38]:
        - link " Calls" [ref=e39] [cursor=pointer]:
          - /url: /calls
          - generic [ref=e40]: 
          - text: Calls
        - button [ref=e41] [cursor=pointer]:
          - generic [ref=e42]: 
      - generic [ref=e43]:
        - link " Documents" [ref=e44] [cursor=pointer]:
          - /url: /documents
          - generic [ref=e45]: 
          - text: Documents
        - button [ref=e46] [cursor=pointer]:
          - generic [ref=e47]: 
      - link " Email" [ref=e49] [cursor=pointer]:
        - /url: /email
        - generic [ref=e50]: 
        - text: Email
      - link " Campaigns" [ref=e52] [cursor=pointer]:
        - /url: /campaigns
        - generic [ref=e53]: 
        - text: Campaigns
      - link " Forms" [ref=e55] [cursor=pointer]:
        - /url: /forms
        - generic [ref=e56]: 
        - text: Forms
      - link " Reports" [ref=e58] [cursor=pointer]:
        - /url: /reports
        - generic [ref=e59]: 
        - text: Reports
    - generic [ref=e61]:
      - generic [ref=e63]: Soft Tech enterprises
      - generic [ref=e64]:
        - generic [ref=e65]: Praful Pawar
        - link "Free account" [ref=e67] [cursor=pointer]:
          - /url: /settings/billing/
        - generic [ref=e68]:
          - textbox "Search" [ref=e69]
          - generic: 
        - generic [ref=e70]:
          - button [ref=e71] [cursor=pointer]:
            - generic [ref=e72]: 
          - button [ref=e73] [cursor=pointer]:
            - generic [ref=e74]: 
          - button [ref=e75] [cursor=pointer]:
            - generic [ref=e76]: 
          - listbox [ref=e77] [cursor=pointer]:
            - generic [ref=e78]: 
            - text:           
  - img [ref=e83] [cursor=pointer]
```

# Test source

```ts
  1  | const { BasePage } = require("./BasePage.js");
  2  | 
  3  | class ContactPage extends BasePage
  4  | {
  5  |     constructor(page)
  6  |     {
  7  |         super(page);
  8  |         
  9  |         this.contactLink = "//a[@href='/contacts']";
  10 | 
  11 |         this.createButton = "//a[@href='/contacts/new']";
  12 | 
  13 |         this.firstname = "//input[@name='first_name']";
  14 | 
  15 |         this.lastname = "//input[@name='last_name']";
  16 | 
  17 |         this.savebutton = "//button[text()='Save']";
  18 | 
  19 |         this.createdContactName = "//span[@class='selectable ']";
  20 |     }
  21 | 
  22 |     async clickOnContactLink()
  23 |     {
  24 |         await this.click(this.contactLink);
  25 |     }
  26 | 
  27 |     async clickOnCreateButton()
  28 |     {
  29 |         await this.click(this.createButton);
  30 |     }
  31 | 
  32 |     async enterFirstNameAndLastName(firstname, lastname)
  33 |     {
  34 |         await this.fill(this.firstname, firstname);
  35 | 
  36 |         await this.fill(this.lastname, lastname);
  37 |     }
  38 | 
  39 |     async clickOnSaveButton()
  40 |     {
  41 |         await this.click(this.savebutton);
  42 |     }
  43 | 
  44 |     async captureCreatedContactName()
  45 |     {
> 46 |         return await this.textContent(locator);
     |                                       ^ ReferenceError: locator is not defined
  47 |     }
  48 | 
  49 | }
  50 | 
  51 | 
  52 | module.exports = {ContactPage};
```