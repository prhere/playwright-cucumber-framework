Feature: Product details

  Background:
    Given I navigate to the application home page
    When I login with username "standard_user" and password "secret_sauce"

  @smoke
  Scenario: Open product details and verify name and price
    When I open product details for "Sauce Labs Backpack"
    Then I should see product name "Sauce Labs Backpack"
    And I should see the product price
    When I go back to the products page
    Then I should see the products page