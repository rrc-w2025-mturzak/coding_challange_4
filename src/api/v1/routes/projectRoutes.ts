import express, { Router } from "express";
import { healthData, 
        createProject, 
        getProjectById, 
        getAllProject, 
        updateProjectByIdAsync, 
        deleteProjectByIdAsync } from "../controllers/projectController";
import { validateRequest } from "../middleware/validateRequest";
import { postSchemas } from "../validation/projectValidation";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const projectRouter: Router = express.Router();

projectRouter.get("/health", healthData);
projectRouter.get("/projects", authenticate, getAllProject);
projectRouter.get("/projects/:id", authenticate, validateRequest(postSchemas.getById), getProjectById);
projectRouter.post("/projects", authenticate, isAuthorized({ hasRole: ["admin" ,"lead"], allowSameUser: true}), validateRequest(postSchemas.create), createProject);
projectRouter.put("/projects/:id", authenticate, isAuthorized({ hasRole: ["admin" ,"lead"], allowSameUser: true}),validateRequest(postSchemas.update), updateProjectByIdAsync);
projectRouter.delete("/projects/:id", authenticate, isAuthorized({ hasRole: ["admin"], allowSameUser: true}),validateRequest(postSchemas.delete), deleteProjectByIdAsync);

export default projectRouter;