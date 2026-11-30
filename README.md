# order-pizza-ui
Demo/POC web ui application meant to demonstrate Software Engineering best practices and knowledge of the following concepts: Javascript programming language, React single page application, WebUI packaging, docker containerization, and GitLab CI/CD 

# Objectives
Objectives provided by stakeholder were noted and planned using the markdown files listed here:
* [Objectives Checklist](./Objectives-Checklist.md) is a checklist markdown where stakeholder expectations are listed
* [Additional Features Checklist](./Additional-Features-Checklist.md) is a checklist markdown where functional and non-functional nice-to-haves were noted and marked off if completed

# Human Development Tools Used
This are notable tools, but not an inclusive list
* OS: Linux Mint
* IDE: Codium
* Language: Javascript/html
* VCS and repository: Git and Github.com
  * [source repo: order-pizza-ui](https://github.com/jnportales/order-pizza-ui/)
* CI/CD Platform: Gitlab.com
  * Container Registry: Gitlab.com
  * [CI/CD for order-pizza-ui](https://gitlab.com/order-pizza-demo/order-pizza-ui/-/pipelines)
* JS Runtime Environment: NodeJS
* Software Image Management and Container Orchestration: Docker; Docker Compose;
  * html web server: Containerized NGINX

# Testing Tools and Practices
* Unit and React Component Testing
  * Jest Js
* Functional Testing
  * Webdriverio
* Accessibility Testing
  * Axe-Core
  * Webdriverio

# AI Tools Used
* LLMs
  * local LLM served by ollama
    * gemma4:12b
  * gemini 3.5 Flash Lite
  * https://gemini.google.com/app
  * google search
* Opencode
  * Opencode was the sole AI coding agent used
    * gemma4:12b
    * gemini 3.5 Flash Lite

# Development Methodology
AI development methodology was iterative, not one-shot. The approach was a paired-programming style between AI and myself. We established the checklists mentioned above and worked through the checklist items one-by-one. AI was used to create the majority of the code in the infancy of the project, then I would come behind it and rewrite, refactor, or polish the AI's code output. Once initial project structure was established we switched roles. I would write some of the code, and use the AI to research possible solutions, check my output, or make suggestions for improvements. When switching back to AI-coding I would refine AI plans before implementing and still polishing once AI delivered code. Unit Tests, Functional Tests, and A11y Tests were wrtitten by me, but I did use AI (Google Search) research questions I had.

The majority of the Gitlab CI/CD configs, Docker/Compose configs, and build server and app server setup was written and configured mainly by me. I used AI to research and propose suggestions, but because these configurations were so small I opted to write them myself rather than polish AI output.

# Usage
To run this locally clone the repository, install npm dependencies, and start the server.
```bash
npm install
npm start
```
Web application will be served at localhost (127.0.0.1) on port 8080. Example http://localhost:8080.
In order to fully use the application you will need to clone and follow each respective README.Md to run the following as well:
* https://github.com/jnportales/order-pizza-b2b-api
* https://github.com/ryan-jeffords-heb/order-pizza-api
  * for a python3 version of order-pizza-api use https://github.com/jnportales/order-pizza-api

With the full environment up, functional tests can be run with:
```bash
npm run tpm:wdio
```