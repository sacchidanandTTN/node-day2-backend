import { Router } from "express";
import { getUser, getUserByUsername, postUser } from "../controllers/userController.js";

const router = Router();

router.get("/", getUser);
router.post("/", postUser);
router.get("/search", getUserByUsername);

export default router;