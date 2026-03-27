Feature: Validate Playwright marketing site
  As an automation engineer
  I want to validate the public Playwright documentation site
  So that I can demonstrate an end-to-end scenario using the framework

  Background:
    Given I navigate to the application home page

  @smoke
  Scenario: Navigate to the getting started guide
    When I open the getting started guide
    Then I should land on documentation containing "Getting started"

  @search
  Scenario Outline: Search for a topic in the docs
    When I search the docs for "<term>"
    Then I should see search results mentioning "<result>"

    Examples:
      | term           | result        |
      | test generator | Test Generator |
      | trace viewer   | Trace viewer   |
