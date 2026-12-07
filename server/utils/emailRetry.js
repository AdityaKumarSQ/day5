import transporter from "../config/nodemailer.congif.js";
import { emailLogger } from "./emailLogger.js";

// Delay function
const delay = (ms) => {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    });
};

// Retry function
export const sendEmailWithRetry = async (
    mailOptions,
    maxAttempts = 3
) => {

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {

        try {
            console.log(`Email attempt: ${attempt}`);

            const info = await transporter.sendMail(mailOptions);

            await emailLogger(
                "SUCCESS",
                mailOptions.to,
                `Email sent on attempt ${attempt}`
            );

            return info;

        } catch (error) {

            await emailLogger(
                "FAILED",
                mailOptions.to,
                `Attempt ${attempt}: ${error.message}`
            );

            // Check for temporary SMTP errors
            const isRetryable =
                error.responseCode >= 400 &&
                error.responseCode < 500;

            // Stop if permanent error or final attempt
            if (!isRetryable || attempt === maxAttempts) {
                throw error;
            }

            const waitTime = 2000 * Math.pow(2, attempt - 1);

            console.log(`Retrying after ${waitTime} ms`);

            await delay(waitTime);
        }
    }
};