# Context-Aware Meeting Assistant Agent for Automotive System Design

## Description

In my broader work I am building an agent-based process for automotive system design. The system model will be kept in version-controlled SysMLv2 files instead of outdated, licensed modeling tools. Agents then read everyday company sources, such as meeting minutes, Jira comments and Confluence pages, to keep the model and the engineers up to date. For this course I build one piece of that vision: an AI assistant connected to Microsoft Teams.

When a meeting invitation is created, the agent reads the agenda and the invitees' roles and works out what the meeting is about and what information each participant needs.

It then searches the available model views and picks the most relevant one. It ranks the candidates by how well they match the agenda and the roles.

Finally, it adds a link to the chosen view to the invitation, with a short note on why it was chosen. This way participants arrive prepared, and the system designer does not have to collect the material by hand.
