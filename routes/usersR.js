import express from 'express'
import { addUser, getUserById } from '../controllers/usersC.js'


const router = express.Router();

router.post("/auth/register",addUser)
router.get("/users/me",getUserById)





export default router