Feature: Test Cogmento Application

        Background:
            Given user is on login page
             When user enter valid username and password
              And user click on login button

        Scenario: Validate create new contact functionality
             When user click on contact link
              And user click on create button
              And user enter firstname and lastname
              And user click on save button
             Then user should be on created contact page

    
        Scenario: Validate create new deals functionality
             When user click on deals link
              And user click on deals create button
              And user enter title and description
              And user click on deals save button
             