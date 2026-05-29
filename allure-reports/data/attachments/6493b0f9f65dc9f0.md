# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\cogmento.feature.spec.js >> Test Cogmento Application >> Validate create new contact functionality
- Location: .features-gen\features\cogmento.feature.spec.js:12:7

# Error details

```
TypeError: Cannot read properties of undefined (reading 'createNewContact')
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
    - generic [ref=e60]:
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
      - generic [ref=e80]:
        - generic [ref=e81]:
          - generic [ref=e83]: Create New Contact
          - generic [ref=e85]:
            - button "Cancel" [ref=e86] [cursor=pointer]:
              - generic [ref=e87]: 
              - text: Cancel
            - button "Save" [ref=e88] [cursor=pointer]:
              - generic [ref=e89]: 
              - text: Save
        - generic [ref=e91]:
          - generic [ref=e92]:
            - generic [ref=e94]:
              - generic [ref=e95]: First Name
              - generic [ref=e96]:
                - generic [ref=e98]: 
                - textbox [ref=e99]
            - generic [ref=e101]:
              - generic [ref=e102]: Last Name
              - generic [ref=e103]:
                - generic [ref=e105]: 
                - textbox [ref=e106]
          - generic [ref=e107]:
            - generic [ref=e109]:
              - generic [ref=e110]: Middle name(s)
              - textbox [ref=e112]
            - generic [ref=e114]:
              - generic [ref=e115]: Company
              - combobox [ref=e116] [cursor=pointer]:
                - textbox [ref=e117]
                - generic [ref=e118]: 
          - generic [ref=e119]:
            - generic [ref=e121]:
              - generic [ref=e122]: Access
              - generic [ref=e123]:
                - button "Public" [ref=e125] [cursor=pointer]:
                  - generic [ref=e126]: 
                  - text: Public
                - generic [ref=e127]:
                  - listbox [disabled]:
                    - alert: Select users allowed access.
                    - generic: 
            - generic [ref=e129]:
              - generic [ref=e130]: Tags
              - combobox [ref=e131]:
                - textbox [ref=e132]
                - generic [ref=e133] [cursor=pointer]: 
          - generic [ref=e134]:
            - generic [ref=e136]:
              - generic [ref=e137]: Email
              - generic [ref=e139]:
                - generic [ref=e141]:
                  - generic [ref=e143]: 
                  - textbox "Email address" [ref=e144]
                - textbox "Personal email, Business, Alt..." [ref=e147]
                - button [ref=e149] [cursor=pointer]:
                  - generic [ref=e150]: 
            - generic [ref=e152]:
              - generic [ref=e153]: Category
              - listbox [ref=e154] [cursor=pointer]:
                - alert [ref=e155]: Select
                - generic [ref=e156]: 
          - generic [ref=e157]:
            - generic [ref=e159]:
              - generic [ref=e160]: Status
              - listbox [ref=e161] [cursor=pointer]:
                - alert [ref=e162]: Select
                - generic [ref=e163]: 
            - generic [ref=e165]:
              - generic [ref=e166]: Description
              - textbox [ref=e167]
          - generic [ref=e168]:
            - generic [ref=e170]:
              - generic [ref=e171]: Social channels
              - generic [ref=e173]:
                - listbox [ref=e175] [cursor=pointer]:
                  - alert [ref=e176]: Twitter
                  - generic [ref=e177]: 
                - textbox "Twitter handle" [ref=e180]
                - button [ref=e182] [cursor=pointer]:
                  - generic [ref=e183]: 
            - generic [ref=e185]:
              - generic [ref=e186]: Time Zone
              - combobox [ref=e187] [cursor=pointer]:
                - textbox [ref=e188]
                - alert
                - generic [ref=e189]: 
          - generic [ref=e190]:
            - generic [ref=e192]:
              - generic [ref=e193]: Address
              - generic [ref=e195]:
                - textbox "Street Address" [ref=e198]
                - textbox "City" [ref=e201]
                - textbox "State / County" [ref=e204]
                - textbox "Post Code" [ref=e207]
                - combobox [ref=e209] [cursor=pointer]:
                  - textbox [ref=e210]
                  - alert [ref=e211]: India
                  - generic [ref=e213]: 
                - button [ref=e215] [cursor=pointer]:
                  - generic [ref=e216]: 
            - generic [ref=e218]:
              - generic [ref=e219]: Phone
              - generic [ref=e221]:
                - combobox [ref=e223] [cursor=pointer]:
                  - textbox [ref=e224]
                  - alert [ref=e225]: India
                  - generic [ref=e227]: 
                - textbox "Number" [ref=e230]
                - textbox "Home, Work, Mobile..." [ref=e233]
                - button [ref=e235] [cursor=pointer]:
                  - generic [ref=e236]: 
          - generic [ref=e237]:
            - generic [ref=e239]:
              - generic [ref=e240]: Position
              - textbox [ref=e242]
            - generic [ref=e244]:
              - generic [ref=e245]: Department
              - textbox [ref=e247]
          - generic [ref=e248]:
            - generic [ref=e250]:
              - generic [ref=e251]: Supervisor
              - combobox [ref=e252] [cursor=pointer]:
                - textbox [ref=e253]
                - generic [ref=e254]: 
            - generic [ref=e256]:
              - generic [ref=e257]: Assistant
              - combobox [ref=e258] [cursor=pointer]:
                - textbox [ref=e259]
                - generic [ref=e260]: 
          - generic [ref=e261]:
            - generic [ref=e263]:
              - generic [ref=e264]: Referred By
              - combobox [ref=e265] [cursor=pointer]:
                - textbox [ref=e266]
                - generic [ref=e267]: 
            - generic [ref=e269]:
              - generic [ref=e270]: Source
              - listbox [ref=e271] [cursor=pointer]:
                - alert [ref=e272]: Select
                - generic [ref=e273]: 
          - generic [ref=e274]:
            - generic [ref=e276]:
              - generic [ref=e277]: Do not Call
              - generic [ref=e278]:
                - checkbox [ref=e279] [cursor=pointer]
                - generic [ref=e280] [cursor=pointer]: Do not Call
            - generic [ref=e282]:
              - generic [ref=e283]: Do not Text
              - generic [ref=e284]:
                - checkbox [ref=e285] [cursor=pointer]
                - generic [ref=e286] [cursor=pointer]: Do not Text
          - generic [ref=e287]:
            - generic [ref=e289]:
              - generic [ref=e290]: Do not Email
              - generic [ref=e291]:
                - checkbox [ref=e292] [cursor=pointer]
                - generic [ref=e293] [cursor=pointer]: Do not Email
            - generic [ref=e295]:
              - generic [ref=e296]: Birthday
              - generic [ref=e297]:
                - generic [ref=e298]:
                  - spinbutton [ref=e299]
                  - generic: 
                - listbox [ref=e300] [cursor=pointer]:
                  - alert [ref=e301]: Month
                  - generic [ref=e302]: 
                - generic [ref=e303]:
                  - spinbutton [ref=e304]
                  - generic: 
          - generic [ref=e305]:
            - generic [ref=e307]:
              - generic [ref=e308]: Identifier
              - textbox [ref=e310]
            - generic [ref=e312]:
              - generic [ref=e313]: Image
              - generic [ref=e315]:
                - generic [ref=e317]: 
                - textbox [ref=e318]
          - generic [ref=e321]:
            - generic [ref=e322]: Last call
            - generic [ref=e323]: Last call display (read-only field)
  - img [ref=e326] [cursor=pointer]
```

# Test source

```ts
  1  | const {Given, When, Then } = require('../fixtures/GlobalFixture.js');
  2  | const {expect} = require('@playwright/test');
  3  | const { contactTestData } = require('../testdata/contactPage.json');
  4  | 
  5  | 
  6  | When('user click on contact link', async ({contactPage}) => {   
  7  |     await contactPage.clickOnContactLink();
  8  | });
  9  | 
  10 | When('user click on create button', async ({contactPage}) => {
  11 |     await contactPage.clickOnCreateButton();
  12 | });
  13 | 
  14 | When('user enter firstname and lastname', async ({contactPage}) => {
  15 | 
> 16 |     const fname = contactTestData.createNewContact.firstName;
     |                                   ^ TypeError: Cannot read properties of undefined (reading 'createNewContact')
  17 |     console.log(fname);
  18 | 
  19 |     const lname = contactTestData.createNewContact.lastName;
  20 |     console.log(lname);
  21 |     
  22 | 
  23 | 
  24 |     await contactPage.enterFirstNameAndLastName("Sonali", "Shinde");
  25 | });
  26 | 
  27 | When('user click on save button', async ({contactPage}) => {
  28 |     await contactPage.clickOnSaveButton();
  29 | });
  30 | 
  31 | 
  32 | Then('user should be on created contact page', async ({contactPage, basePage}) => {
  33 | 
  34 |     await basePage.waitForTimeout();
  35 | 
  36 |     const createdName = await contactPage.captureCreatedContactName();
  37 | 
  38 |     console.log(createdName);
  39 | 
  40 |     await expect(createdName).toContain("Sonali");
  41 | 
  42 | 
  43 | });
  44 | 
```