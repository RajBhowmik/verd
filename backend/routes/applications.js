import { Router } from "express";
import prisma from "../config/db.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { brandName, founderName, email, heroSku, monthlyRevenue } = req.body;
    if (!brandName || !founderName || !email) {
      return res
        .status(400)
        .json({ error: "Brand name, founder name and email are required" });
    }
    const application = await prisma.application.create({
      data: {
        brandName,
        founderName,
        email,
        heroSku: heroSku || "",
        monthlyRevenue: monthlyRevenue || "",
        status: "submitted",
      },
    });
    res.status(201).json({ id: application.id, status: application.status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;