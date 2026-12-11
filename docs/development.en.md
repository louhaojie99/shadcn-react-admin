# Development Guide

English | [简体中文](./development.md)

After creating a project from this template, choose a prompt based on your project type, fill in the project details, and give it to your AI coding assistant. See [AGENTS.md](../AGENTS.md) for the development guidelines.

## Admin Dashboard

```text
Build an admin dashboard using the current template. First, read AGENTS.md in the project root and follow the coding guidelines. Reuse the existing layout, components and request utilities wherever possible. Refer to the component examples on the Frontend Assets page.

Project name: xxx
API documentation: xxx (e.g. a Swagger or Apifox link, or the path to an OpenAPI file)
API base URL: xxx (development API base URL, configured via VITE_BASE_URL)

By default, design and develop the complete admin dashboard, covering all business modules described in the project materials. Implement the pages, routes and menus for each module, and integrate the backend according to the API documentation. If information is missing or contradictory, list the items that require clarification and continue implementing the parts that are clear. Once development is complete, run code checks and verify the pages according to AGENTS.md. Report the completed features, verification results and any outstanding integration work.
```

## Web Product

```text
Design and build a web product using the current template. First, read AGENTS.md in the project root and follow the coding guidelines. Reuse the base components, theme styles and request utilities wherever possible.

Project name: xxx
Product requirements: xxx (product description or requirements document)
Design mockups: xxx (Figma link, design files or screenshots)
API documentation: xxx (if applicable)
API base URL: xxx (if applicable, configured via VITE_BASE_URL)

Reproduce the page layouts, visual styles and interaction details from the design mockups. Implement the navigation and business workflows based on the product requirements. Remove any admin layout, demo pages and associated routes that the project does not need. Implement all product features and pages, and integrate the backend according to the API documentation. If information is missing or contradictory, list the items that require clarification and continue implementing the parts that are clear. Once development is complete, run code checks and verify the pages according to AGENTS.md. Report the completed features, verification results and any outstanding integration work.
```
