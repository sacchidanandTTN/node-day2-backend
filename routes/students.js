

import {Router} from "express";
import { deleteStudent, getAllStudent } from "../controllers/studentController.js";

const router = new Router()
router.get("/",getAllStudent)
router.delete("/:id",deleteStudent)

export default router;
