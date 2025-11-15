import express from "express";
import {
    createProject,
    assignManager,
    getAllProjects,
    getProjectById,
    deleteProject,
    getManagerProjects,
    assignSupervisor
} from "../controllers/projectController.js";

import { auth } from "../middleware/auth.js";
import { roleCheck } from "../middleware/role.js";

const router = express.Router();

// CREATE PROJECT (admin only)
router.post("/create", auth, roleCheck("admin"), createProject);

// ASSIGN MANAGER (admin only)
router.post("/assign-manager", auth, roleCheck("admin"), assignManager);

// OPTIONAL (manager or admin)
router.get("/", auth, getAllProjects);

// Get Manager Projects
router.get("/my-projects", auth, getManagerProjects);

// GET SINGLE PROJECT
router.get("/:id", auth, getProjectById);

// DELETE PROJECT (admin only)
router.delete("/:id", auth, roleCheck("admin"), deleteProject);

router.post(
    "/assign-supervisor",
    auth,
    roleCheck("admin", "manager"), // admin or manager dono assign kar sakte hain
    assignSupervisor
);





export default router;
