const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth_prisma");

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => res.json({ message: "LegalScan API running ✓" }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✓ Server running on http://localhost:${PORT}`));
