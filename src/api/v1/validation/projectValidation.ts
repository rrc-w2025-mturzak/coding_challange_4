import Joi from "joi";

// Post operation schemas organized by request part
export const postSchemas = {
    // POST /project - Create new post
    create: {
        body: Joi.object({
            name: Joi.string().required().messages({
                "any.required": "Project name is required",
                "string.empty": "Project name cannot be empty",
            }),
            status: Joi.string().required().messages({
                "any.required": "status is required",
                "string.empty": "status cannot be empty",
            }),
        }),
    },

    // GET /project/:id - Get single post
    getById: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Project ID is required",
                "string.empty": "Project ID cannot be empty",
            }),
        }),
        query: Joi.object({
            include: Joi.string().valid("comments", "author").optional(),
        }),
    },

    // PUT /project/:id - Update post
    update: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Product ID is required",
                "string.empty": "Product ID cannot be empty",
            }),
        }),
        body: Joi.object({
             name: Joi.string().required().messages({
                "any.required": "Project name is required",
                "string.empty": "Project name cannot be empty",
            }),
            status: Joi.string().optional().messages({
                "any.required": "status is required",
                "string.empty": "status cannot be empty",
            }),
        }),
    },

    // DELETE /project/:id - Delete post
    delete: {
        params: Joi.object({
            id: Joi.string().required().messages({
                "any.required": "Project ID is required",
                "string.empty": "Project ID cannot be empty",
            }),
        }),
    },
};