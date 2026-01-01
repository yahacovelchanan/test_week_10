import express from 'express'
import { addMessage } from '../controllers/messagesC.js'





const router = express.Router();

router.post("/messages/encrypt",addMessage)





export default router

