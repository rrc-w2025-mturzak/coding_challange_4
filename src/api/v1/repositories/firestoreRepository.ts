import { db } from "../config/firebaseConfig";
import { DocumentReference, QuerySnapshot } from "firebase-admin/firestore";
import { Project } from "../models/projectModel";
import { ProjectCreateRequest } from "../models/projectCreateRequestModel";
import { ProjectDTO } from "../models/projectDTO";

export const addProject = async (item:ProjectCreateRequest): Promise<string> => {

    const docRef: DocumentReference = db.collection("projects").doc("4");

    const itemEntity: Project = {
        name: item.name,
        status: item.status,
        createdAt: new Date()
    }
    await docRef.set(itemEntity);
    return docRef.id;
};

export const getProjectById = async (id: string): Promise<ProjectDTO | undefined> => {
    const docRef: DocumentReference = db.collection("projects").doc(id);

    const doc = await docRef.get();

    if (doc.exists) {
        let data = doc.data();

        return {
            id: doc.id,
            name: data!.name,
            status: data!.status,
            createdAt: data!. createdAt
        }
    } else {
        console.log("No such project!");
    }
};

export const getProjects = async (): Promise<Array<ProjectDTO> | undefined> => {

    const snapshot: QuerySnapshot = await db.collection("projects").get();

    const projects: ProjectDTO[] = []
    snapshot.forEach((doc) => {
        let data = doc.data();
        projects.push({
            id: doc.id,
            name: data!.name,
            status: data!.status,
            createdAt: data!. createdAt
        });
    });

    return projects;
};

export const updateProjects = async (id: string , item: ProjectCreateRequest): Promise<void> => {

    const docRef: DocumentReference = db.collection("projects").doc(id);

    await docRef.update({
        name: item.name,
        status: item.status
    });
    return;
};

export const deleteProject = async (id: string): Promise<void> => {

    const docRef: DocumentReference = db.collection("projects").doc(id);

    await docRef.delete();
};
