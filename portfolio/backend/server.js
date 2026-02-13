// Import required packages
require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

// Create app
const app = express();

// Port number
const PORT = 5000;

// Middleware (important)
app.use(cors()); // allow frontend access
app.use(express.json()); // read JSON data

// Test route (to check server)
app.get("/", (req, res) => {
    res.send("Backend is running");
});

// Contact form route
app.post("/contact", async (req, res) => {

    // Get data from frontend
    const { name, email, message } = req.body;

    try {
        // Email setup
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL,
                pass: process.env.EMAIL_PASS
            }

        });

        // Send email
        await transporter.sendMail({
            from: email,
            to: process.env.EMAIL,
            subject: "New Contact Message from Portfolio",
            html: `
                <h3>New Message</h3>
                <p><b>Name:</b> ${name}</p>
                <p><b>Email:</b> ${email}</p>
                <p><b>Message:</b><br>${message}</p>
            `
        });

        res.status(200).json({ success: true, message: "Message sent successfully" });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error sending message" });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
