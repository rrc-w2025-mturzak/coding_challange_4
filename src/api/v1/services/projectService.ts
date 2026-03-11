import { addProject, getProjectById, getProjects, updateProjects, deleteProject } from "../repositories/firestoreRepository";
import { ProjectReponse } from "../models/projectResponse";
import { ProjectCreateRequest } from "../models/projectCreateRequestModel";
import { ProjectDTO } from "../models/projectDTO";

export const createNewProject =  async (item: ProjectCreateRequest): Promise<string> => {
    return await addProject(item); 
}

export const getProjectByIdAsync = async (id: string): Promise<ProjectReponse> => {
    let entity = await getProjectById(id);
    return {
        id: entity?.id,
        name: entity?.name
    };
}

export const getAllProjects = async (): Promise<Array<ProjectDTO> | undefined> => {
    return await getProjects();
}

export const updateProjectById = async (id: string, item: ProjectCreateRequest): Promise<void> => {
    await updateProjects(id, item);
    return;
}

export const deleteProjectById = async (id: string): Promise<void> => {
    await deleteProject(id)
}