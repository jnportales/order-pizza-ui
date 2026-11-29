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
* CI/CD Platform: Gitlab.com
  * Container Registry: Gitlab.com
* JS Runtime Environment: NodeJS
* Software Image Management and Container Orchestration: Docker; Docker Compose;
  * html web server: Containerized NGINX

# Testing Tools and Practices
* Unit Testing
  * Jest Js
* React Component Testing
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
AI development methodology was iterative, not one-shot. The approach was a paired-programming style with AI. We established the checklists mentioned above and worked through the checklist items one-by-one, sometimes even iterating on smaller tasks of each checklist item. AI was used to create the majority of the code in the infancy of the project, then I would come behind it and rewrite, refactor, or polish the AI's code output. Once a majority of the code was established, then we switched roles. I would write some of the code, and use the AI to research possible solutions, check my output, or make suggestions for improvements.

It's worth noting that the majority of the Gitlab CI/CD configs, Docker/Compose configs, and build server and app server setup written and 