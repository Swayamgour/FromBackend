import express from "express";
import { registerUser, loginUser , getAllUser } from "../controllers/authController.js";

// import { registerUser } from "../controllers/authController.js";
import { auth } from "../middleware/auth.js";
import { roleCheck } from "../middleware/role.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.post(
    "/create-user",
    auth,
    roleCheck("admin"),
    registerUser
);

// router.get("/", auth, getAllUser)
router.get("/", auth, roleCheck("admin"), getAllUser);


// router.get("/", auth, getAllProjects);

export default router;
