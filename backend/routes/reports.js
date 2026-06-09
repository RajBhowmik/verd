import { Router } from "express";
import prisma from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, async (req, res) => {
  try {
    const brand = await prisma.brand.findFirst({ where: { userId: req.user.id } });
    if (!brand) return res.json({ hasBrand: false, reports: [] });
    const reports = await prisma.report.findMany({
      where: { brandId: brand.id },
      orderBy: { createdAt: "desc" },
    });
    res.json({ hasBrand: true, reports });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", requireAuth, async (req, res) => {
  try {
    const brand = await prisma.brand.findFirst({ where: { userId: req.user.id } });
    if (!brand) return res.status(404).json({ error: "No brand for this account" });
    // Ownership-scoped: report must belong to the user's brand.
    const report = await prisma.report.findFirst({
      where: { id: req.params.id, brandId: brand.id, userId: req.user.id },
    });
    if (!report) return res.status(404).json({ error: "Report not found" });
    if (report.locked) {
      return res.status(403).json({ error: "This report is locked for the upcoming quarter" });
    }
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;