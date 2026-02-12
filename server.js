//server.js
//console.log('load server js')
import app from './app.js';
import readmeRoute from './routes/readme.js';

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./docs/swagger.js";
const swaggerOptions = {
  swaggerOptions: {
    withCredentials: true,
    docExpansion: "none",
    defaultModelsExpandDepth: -1 
  }
};

const port = process.env.APP_PORT || 8012;
const url=process.env.SERVER_URL || "http://localhost"
const root=process.env.ROOT || "/api/rme"
app.use('/api', readmeRoute);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerOptions));

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    console.log(`url : ${url}:${port}${root}`);
    console.log(`swagger url : ${url}:${port}/api-docs`);
});