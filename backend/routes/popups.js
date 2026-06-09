import { Router } from "express";
import prisma from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const events = await prisma.popupEvent.findMany({ orderBy: { date: "asc" } });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/registrations/mine", requireAuth, async (req, res) => {
  try {
    const regs = await prisma.eventRegistration.findMany({
      where: { userId: req.user.id },
      include: { event: true },
      orderBy: { createdAt: "desc" },
    });
    res.json(regs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/:id/register", requireAuth, async (req, res) => {
  try {
    const event = await prisma.popupEvent.findFirst({ where: { id: req.params.id, userId: req.user.id } });
    if (!event) return res.status(404).json({ error: "Event not found" });

    const existing = await prisma.eventRegistration.findFirst({
      where: { eventId: event.id, userId: req.user.id },
    });
    if (existing) {
      return res.status(409).json({ error: "You are already registered for this pop-up" });
    }

    const reg = await prisma.eventRegistration.create({
      data: { eventId: event.id, userId: req.user.id, status: "confirmed" },
      include: { event: true },
    });
    res.status(201).json(reg);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;