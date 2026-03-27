Feature: Login

  Background:
    Given I navigate to the application home page

  @smoke
  Scenario: Login with valid credentials
    When I login with username "standard_user" and password "secret_sauce"
    Then I should see the products page