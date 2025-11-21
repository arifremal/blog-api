import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'My API',
      version: '1.0.0',
      description: 'API documentation',
    },
    servers: [{ url: "http://localhost:3000" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    //   schemas: {
    //     User: {
    //       type: "object",
    //       required: ["id", "email", "name"],
    //       properties: {
    //         id: {
    //           type: "string",
    //           description: "User ID",
    //         },
    //         email: {
    //           type: "string",
    //           format: "email",
    //           description: "User email",
    //         },
    //         name: {
    //           type: "string",
    //           description: "User name",
    //         },
    //         createdAt: {
    //           type: "string",
    //           format: "date-time",
    //         },
    //       },
    //     },
    //     Error: {
    //       type: "object",
    //       properties: {
    //         message: {
    //           type: "string",
    //         },
    //         statusCode: {
    //           type: "integer",
    //         },
    //       },
    //     },
    //     // Add more schemas as needed
    //   },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJSDoc(options)

export default swaggerSpec