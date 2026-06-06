import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient(); // Initialize Prisma Client

export const getProjects =  async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const projects = await prisma.project.findMany();
        res.json(projects);
    } catch (error: any) {
        res.status(500).json({ error: `An error occurred while fetching projects. Error: ${error.message}` });
    }
};

export const createProject =  async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const { name, description, startDate, endDate} = req.body;
        const newProject = await prisma.project.create({
            data: {
                name,
                description,
                startDate: new Date(startDate),
                endDate: new Date(endDate)
            }
        });
        res.status(201).json(newProject);
    } catch (error: any) {
        res.status(500).json({ error: `An error occurred while creating projects. Error: ${error.message}` });
    }
};