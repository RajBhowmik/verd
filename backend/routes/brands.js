import { Router } from "express";
import prisma from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const brands = await prisma.brand.findMany({
      orderBy: { createdAt: "asc" },
      include: { products: { take: 1 } },
    });
    res.json(brands);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const brand = await prisma.brand.findFirst({
      where: { id: req.params.id, userId: req.user.id },
      include: { products: true },
    });
    if (!brand) return res.status(404).json({ error: "Brand not found" });
    res.json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    const { name, tagline, story, founderName, heroSku, imageSeed } = req.body;
    if (!name) return res.status(400).json({ error: "Brand name is required" });
    const brand = await prisma.brand.create({
      data: {
        name,
        tagline: tagline || "",
        story: story || "",
        founderName: founderName || "",
        heroSku: heroSku || "",
        imageSeed: imageSeed || "verde-brand",
        userId: req.user.id,
      },
    });
    res.status(201).json(brand);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;