import swaggerUi from "swagger-ui-express";
import swaggerDocument from "../swagger/swagger.json";

export const swaggerSetup = (app: any) => {
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
};
