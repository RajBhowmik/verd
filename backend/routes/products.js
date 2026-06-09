import { Router } from "express";
import prisma from "../config/db.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { skinType, concern } = req.query;
    const where = {};
    if (skinType) where.skinTypes = { has: skinType };
    if (concern) where.concerns = { has: concern };
    const products = await prisma.product.findMany({
      where,
      orderBy: { createdAt: "asc" },
      include: { brand: true },
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: req.params.id },
      include: { brand: true },
    });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;