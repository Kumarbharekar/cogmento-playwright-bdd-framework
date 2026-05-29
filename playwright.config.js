const {defineBddConfig} = require('playwright-bdd');
const {defineConfig} = require('@playwright/test');



const testDir = defineBddConfig({

  features : 'features/*.feature',
  steps : 'steps/*.steps.js',
 importTestFrom : 'fixtures/GlobalFixture.js'
})

export default defineConfig({

  testDir,
  retries : 1,
  workers : 2,
  timeout : 60 * 1000,
  fullyParallel : true,
  reporter : [['list'], ['html'], ['allure-playwright']],
  
  use :
  {
    headless : false,
    screenshot : 'on',
    video : 'retain-on-failure',
    trace : 'on'
  },

  projects :
  [
    {
      name : 'chromium',
      use :
      {
        browserName : 'chromium'
      }
    },
    {
      name : 'firefox',
      use :
      {
        browserName : 'firefox'
      }
    },
    {
      name : 'webkit',
      use :
      {
        browserName : 'webkit'
      }
    }
  ]


})


