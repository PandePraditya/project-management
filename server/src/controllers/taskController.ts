import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient(); // Initialize Prisma Client

export const getTasks =  async (
    req: Request,
    res: Response
): Promise<void> => {
    const { projectId } = req.query;
    try {
        const tasks = await prisma.task.findMany({
            where: {
                projectId: Number(projectId)
            },
            include: {
                author: true,
                assignee: true,
                comments: true,
                attachments: true
            }
        });
        res.json(tasks);
    } catch (error: any) {
        res.status(500).json({ error: `An error occurred while fetching tasks. Error: ${error.message}` });
    }
};

export const createTask =  async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { 
            title,
            description,
            status,
            priority,
            tags,
            startDate,
            dueDate,
            points,
            projectId,
            authorUserId,
            assignedUserId
        } = req.body;
        const newTask = await prisma.task.create({
            data: {
                title,
                description,
                status,
                priority,
                tags: tags || [],
                startDate: new Date(startDate),
                dueDate: new Date(dueDate),
                points: Number(points),
                projectId: Number(projectId),
                authorUserId: Number(authorUserId),
                assignedUserId: Number(assignedUserId)
            }
        });
        res.status(201).json(newTask);
    } catch (error: any) {
        res.status(500).json({ error: `An error occurred while creating tasks. Error: ${error.message}` });
    }
};

export const updateTaskStatus =  async (
    req: Request,
    res: Response
): Promise<void> => {
    const { taskId } = req.params;
    const { status } = req.body;
    try {
        const updatedTask = await prisma.task.update({
            where: {
                id: Number(taskId)
            },
            data: {
                status: status
            }
        });
        res.json(updatedTask);
    } catch (error: any) {
        res.status(500).json({ message: `An error occurred while updating task. Error: ${error.message}` });
    }
};

export const getUserTasks =  async (
    req: Request,
    res: Response
): Promise<void> => {
    const { userId } = req.params;
    try {
        const tasks = await prisma.task.findMany({
            where: {
                OR: [
                    { authorUserId: Number(userId) },
                    { assignedUserId: Number(userId) },
                ]
            },
            include: {
                author: true,
                assignee: true,
            }
        });
        res.json(tasks);
    } catch (error: any) {
        res.status(500).json({ error: `An error occurred while retrieving users tasks. Error: ${error.message}` });
    }
};