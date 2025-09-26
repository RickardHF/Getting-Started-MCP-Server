# Getting Started with MCP Servers

This repository aims to give a quick introduction in MCP Servers, and in this case we will look specifically at http hosted options. 
We are using express.js with typescript in these examples, but SDKs do exist for other languages as well.

# Base structure

There are multiple ways of hosting MCP Servers, you can run it as a node package, an Docker image, or, as we will discuss in this repo as a web server/API.

We set up the API and within that we will host the MCP Server itself. We create a POST endpoint, which clients will use to connect and communicate with the MCP server itself. This communication can be made stateful, but for simplicity we will not implement any stateful design. In the API we configure the MCP server; naming it, versioning it, and registrering tools, resources and promts.

The clients will use the same POST endpoint for establishing connection, listing the available tools, resources and prompts, and acting these out/performing these actions.


