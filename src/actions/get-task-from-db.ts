"use server"

import { prisma } from "@/utils/prisma";

export const getTask = async () => {
    try {
        const tasks = await prisma.task.findMany()
        console.log(tasks)
        if(!tasks) return
    
        return tasks
    } catch (error) {
        throw error
    }
}

