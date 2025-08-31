import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { PrismaClient } from "../generated/prisma/index.js";
import { initializeTools } from "./tools.js";
export class TodoListMCP {
    db;
    server = new McpServer({
        name: "@rupert/todo-server",
        version: "1.0.0",
        capabilities: {
            transports: {
                stdio: {},
            },
            tools: {},
        },
    }, {
        instructions: "Lets you manage your todo list",
    });
    constructor(db) {
        this.db = db;
    }
    async init() {
        initializeTools(this);
        console.error("TodoListMCP initialized");
    }
}
const db = new PrismaClient();
async function main() {
    const agent = new TodoListMCP(db);
    await agent.init();
    const transport = new StdioServerTransport();
    await agent.server.connect(transport);
    console.error("TodoListMCP Server is running...");
}
main().catch((err) => {
    db.$disconnect();
    console.error("Error starting server:", err);
    process.exit(1);
});
