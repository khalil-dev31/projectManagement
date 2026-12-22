import express from "express";
import cors from "cors";
import "dotenv/config";
import connect from "./src/config/database.js";
import organizationRoutes from "./src/organizations/organization.routes.js";
import userRoutes from "./src/users/user.routes.js";
import teamRoutes from "./src/teams/team.routes.js";
import projectRoutes from "./src/projects/project.routes.js";
import taskRoutes from "./src/tasks/task.routes.js";
import errorHandler from "./src/middlewares/errorHandler.js";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./src/config/swagger.js";
import { sendEmail } from "./src/config/email.js";
import fileRoutes from "./src/files/file.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/files", fileRoutes);
app.post("/test-email", async (req, res, next) => {
  try {
    await sendEmail({
      to: req.body.to,
      subject: "Project Management API Test",
      html: "<h2>Email sender is working!</h2><p>Your backend can send emails successfully.</p>",
    });

    res.status(200).json({
      message: "Email sent successfully",
    });
  } catch (error) {
    next(error);
  }
});

app.use(errorHandler);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Project Management API is running",
  });
});

connect();

app.use("/organizations", organizationRoutes);
const PORT = process.env.PORT || 3000;

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/users", userRoutes);
app.use("/teams", teamRoutes);
app.use("/projects", projectRoutes);
app.use("/tasks", taskRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
