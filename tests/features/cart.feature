Feature: Cart

  Background:
    Given I navigate to the application home page

  @smoke
  Scenario: Add Sauce Labs Backpack to the cart
    When I login with username "standard_user" and password "secret_sauce"
    And I add Sauce Labs Backpack to the cart
    Then I should see cart badge count "1"