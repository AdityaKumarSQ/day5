// 
import transporter from "../config/nodemailer.congif.js";
import handlebars from "handlebars";
import fs from "node:fs/promises";
import { generateOTP } from "../utils/otp.js";
//import { emailLogger } from "../utils/emailLogger.js";
// export const sendEmail = async (req, res) => {
//     try {
//         console.log("Request Body:", req.body);

//         const { name, email } = req.body || {};

//         if (!name || !email) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Name and email are required"
//             });
//         }

//         // Read the template file
//         const source = await fs.readFile(
//             "./templates/welcome.hbs",
//             "utf8"
//         );

       

//         // Compile the template
//         const template = handlebars.compile(source);

//         // Pass dynamic data
//         const html = template({
//             name: name,
//             email: email,
//             company: "Speqto",
//             website: "https://example.com"
//         });

//         // Send email with attachment
//         const info = await transporter.sendMail({
//             from: process.env.EMAIL_USER,
//             to: email,
//             subject: "Welcome to Our Application",
//             html: html,

//             attachments: [
//                 {
//                     filename: "images.jpeg",
//                     path: "./attachmentpdf/images.jpeg"
//                 }
//             ]
//         });

//         res.status(200).json({
//             success: true,
//             message: "Template email with attachment sent successfully",
//             messageId: info.messageId
//         });

//     } catch (error) {
//         console.log(error);

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };
// export const sendEmail = async (req, res) => {

//     const { name, email } = req.body || {};

//     try {
//         if (!name || !email) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Name and email are required"
//             });
//         }

//         const source = await fs.readFile(
//             "./templates/welcome.hbs",
//             "utf8"
//         );

//         const template = handlebars.compile(source);

//         const html = template({
//             name: name,
//             email: email,
//             company: "Speqto",
//             website: "https://example.com"
//         });

//         const info = await transporter.sendMail({
//             from: process.env.EMAIL_USER,
//             to: email,
//             subject: "Welcome to Our Application",
//             html: html,

//             attachments: [
//                 {
//                     filename: "images.jpeg",
//                     path: "./attachmentpdf/images.jpeg"
//                 }
//             ]
//         });

//         // Log success
//         await emailLogger(
//             "SUCCESS",
//             email,
//             `Message ID: ${info.messageId}`
//         );

//         res.status(200).json({
//             success: true,
//             message: "Email sent successfully",
//             messageId: info.messageId
//         });

//     } catch (error) {

//         // Log failure
//         await emailLogger(
//             "FAILED",
//             email || "Unknown",
//             error.message
//         );

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };
import { sendEmailWithRetry } from "../utils/emailRetry.js";

export const sendEmail = async (req, res) => {

    try {
        const { name, email } = req.body || {};

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
        }

        // Read template
        const source = await fs.readFile(
            "./templates/welcome.hbs",
            "utf8"
        );

        // Compile template
        const template = handlebars.compile(source);

        // Generate dynamic HTML
        const html = template({
            name: name,
            email: email,
            company: "Speqto",
            website: "https://example.com"
        });

        // Email options
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "Welcome to Our Application",
            html: html,

            attachments: [
                {
                    filename: "images.jpeg",
                    path: "./attachmentpdf/images.jpeg"
                }
            ]
        };

        // Send email with retry mechanism
        const info = await sendEmailWithRetry(mailOptions, 3);

        res.status(200).json({
            success: true,
            message: "Email sent successfully",
            messageId: info.messageId
        });

    } catch (error) {

        console.error(error.message);

        res.status(500).json({
            success: false,
            message: "Unable to send email"
        });
    }
};


export const sendOTP = async (req, res) => {
    try {
        const { name, email } = req.body || {};

        if (!name || !email) {
            return res.status(400).json({
                success: false,
                message: "Name and email are required"
            });
        }

        // Generate OTP
        const otp = generateOTP();

        // Read template
        const source = await fs.readFile(
            "./templates/otp.hbs",
            "utf8"
        );

        // Compile template
        const template = handlebars.compile(source);

        // Generate HTML
        const html = template({
            name: name,
            otp: otp
        });

        // Send OTP email
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: "alpha30.8080@gmail.com",
            subject: "Email Verification OTP",
            html: html
        });

        res.status(200).json({
            success: true,
            message: "OTP sent successfully",
            messageId: info.messageId
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};