import { Router } from "express";
import { validateLoginUser, validateRegisterUser } from "../validators/auth.validator";
import { logincontroller, registercontroller } from "../controllers/auth.controller";

const router = Router()


router.post("/register", validateRegisterUser, registercontroller)
router.post("login", validateLoginUser, logincontroller)


export default router