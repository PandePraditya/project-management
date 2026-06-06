import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient(); // Initialize Prisma Client

export const getTeams =  async (
    req: Request,
    res: Response
): Promise<void> => {
    try {
        const teams = await prisma.team.findMany();

        const teamWithUsernames = await Promise.all(
            teams.map(async (team: any) => {
                const productOwner = await prisma.user.findUnique({
                    where: { userId: team.productOwnerUserId! },
                    select: { username: true },
                });

                const projectManager = await prisma.user.findUnique({
                    where: { userId: team.projectManagerUserId! },
                    select: { username: true },
                });

                return {
                    ...team,
                    productOwnerUsername: productOwner?.username,
                    projectManagerUsername: projectManager?.username,
                }
            })
        );

        res.json(teamWithUsernames);
    } catch (error: any) {
        res.status(500).json({ error: `An error occurred while fetching teams. Error: ${error.message}` });
    }
};