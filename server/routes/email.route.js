import express from "express";
import { sendEmail, sendOTP } from "../controller/email.controller.js";

const router= express.Router();

router.post("/send",sendEmail);
router.post("/emailOTP",sendOTP)

export default router;