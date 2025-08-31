import { z } from "zod";
export const initializeTools = (agent) => {
    agent.server.registerTool("addTodo", {
        title: "Add Todo",
        description: "Add an item to the todo list",
        inputSchema: { title: z.string(), content: z.string() },
    }, async ({ title, content }) => {
        const newTodo = await agent.db.todo.create({
            data: {
                title,
                content,
            },
        });
        return {
            content: [
                {
                    type: "text",
                    text: `Todo item added with ID: ${newTodo.id}`,
                },
            ],
        };
    });
    agent.server.registerTool("getTodoById", {
        title: "Get Todo By ID",
        description: "Get a specific todo item by it's ID",
        inputSchema: { id: z.number() },
    }, async ({ id }) => {
        const foundTodo = await agent.db.todo.findFirst(id);
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(foundTodo, null, 2),
                },
            ],
        };
    });
    agent.server.registerTool("getAllTodos", {
        title: "Get All Todos",
        description: "Retrieve all todo items",
    }, async () => {
        const todos = await agent.db.todo.findMany();
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(todos, null, 2),
                },
            ],
        };
    });
    agent.server.registerTool("deleteTodoById", {
        title: "Delete Todo By ID",
        description: "Delete a specific todo item by it's ID",
        inputSchema: { id: z.number() },
    }, async ({ id }) => {
        const todos = await agent.db.todo.delete({
            where: { id },
        });
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(todos, null, 2),
                },
            ],
        };
    });
};
