import fs from "node:fs/promises";

export const emailLogger = async (status, email, message) => {
    try {
        const date = new Date().toISOString();

        const log = `[${date}] [${status}] Email: ${email} | ${message}\n`;

        // Create logs directory if it doesn't exist
        await fs.mkdir("./logs", { recursive: true });

        // Append logs to the file
        await fs.appendFile("./logs/email.log", log);

        console.log(log);

    } catch (error) {
        console.error("Logging failed:", error.message);
    }
};