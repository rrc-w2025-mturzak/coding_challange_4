import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import { successResponse } from "../models/responseModel";
import { createNewProject, getProjectByIdAsync, getAllProjects, updateProjectById, deleteProjectById } from "../services/projectService";
import { ProjectCreateRequest } from "../models/projectCreateRequestModel";

export const healthData = (req: Request, res: Response) => {
    res.status(HTTP_STATUS.OK).json({
        status: HTTP_STATUS.OK,
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0"
    });
};


export const createProject = async (req: Request, res: Response) => {
    const requestProject: ProjectCreateRequest = {
        name: req.body.name,
        status: req.body.status
    }
    let result = await createNewProject(requestProject)
    res.status(HTTP_STATUS.CREATED).send(result)
}

export const getProjectById = async (req: Request, res: Response) => {
    try {
        let id = req.params.id as string;
        let results = await getProjectByIdAsync(id)

        res.status(HTTP_STATUS.OK).json(successResponse(results, "Project retrieved"))
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: "Internal Server Error"})
    }
}

export const getAllProject = async (req: Request, res: Response) => {
    try {
        const projects = await getAllProjects();
        res.status(HTTP_STATUS.OK).json(successResponse(projects, "Projects retrieved"))
    } catch (error) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({ message: "Internal Server Error"})
    }
}

export const updateProjectByIdAsync = async (req: Request, res: Response) => {
    let id: string = req.params.id as string; 
    let request: ProjectCreateRequest = {
        name: req.body.name,
        status: req.body.status
    }

    await updateProjectById(id, request)

    res.status(HTTP_STATUS.NO_CONTENT).send(`Project ${id} was updated`);
}

export const deleteProjectByIdAsync = async (req: Request, res: Response) => {
    let id = req.params.id as string;
    await deleteProjectById(id)

    res.status(HTTP_STATUS.NO_CONTENT).send(`Project ${id} was deleted`);
}
