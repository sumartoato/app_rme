//docs/swagger.js
import swaggerJSDoc from "swagger-jsdoc";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const PORT = process.env.APP_PORT || 8012;
const ROOT = process.env.ROOT || "/api/rme";
const SERVER = process.env.SERVER_URL || "Localhost";


export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "eBAPA Actual API",
      version: "1.0.0",
      description: "Dokumentasi API Role Permission"
    },
    servers: [
      {
        url: `${SERVER}:${PORT}${ROOT}`,
        description: "Local User API"
      }
    ],
    components: {
      securitySchemes: {
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "cbsitdiautho"   
        },
          bearerAuth: {
          type: "http",
          scheme: "bearer",
        bearerFormat: "JWT"
        }
      },
      schemas: {
      User: {
        type: "object",
        properties: {
          user_id: { type: "integer", example: 1 },
          company_id: { type: "integer", example: 1 },
          username: { type: "string", example: "hrd.admin" },
          full_name: { type: "string", example: "Admin HRD" },
          email: { type: "string", example: "hrd@rme.co.id" },
          is_active: { type: "boolean", example: true }
        }
      },
      UserCreate: {
        type: "object",
        required: ["company_id", "username", "password"],
        properties: {
          company_id: { type: "integer", example: 1 },
          username: { type: "string", example: "user.new" },
          password: { type: "string", example: "user123" },
          full_name: { type: "string", example: "User Baru" },
          email: { type: "string", example: "user@rme.co.id" }
        }
      },
      UserUpdate: {
        type: "object",
        required: ["user_id"],
        properties: {
          user_id: { type: "integer", example: 1 },
          full_name: { type: "string", example: "User Update" },
          email: { type: "string", example: "user_update@rme.co.id" },
          is_active: { type: "boolean", example: true }
        }
      }
    }
    },
    security: [
      { cookieAuth: [] }
    ]
  },
  apis: ["./routes/*.js"]
});
