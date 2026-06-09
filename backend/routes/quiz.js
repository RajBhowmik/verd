import { Router } from "express";
import prisma from "../config/db.js";

const router = Router();

const QUESTIONS = [
  {
    id: "skinType",
    prompt: "How does your skin usually feel by midday?",
    options: [
      { value: "dry", label: "Tight or flaky" },
      { value: "oily", label: "Shiny across the T-zone" },
      { value: "combination", label: "Oily center, dry edges" },
      { value: "sensitive", label: "Easily reactive or stinging" },
      { value: "normal", label: "Comfortable and balanced" },
    ],
  },
  {
    id: "concern",
    prompt: "What would you most like to change?",
    options: [
      { value: "hydration", label: "Lasting hydration" },
      { value: "barrier", label: "A stronger moisture barrier" },
      { value: "acne", label: "Fewer breakouts" },
      { value: "texture", label: "Smoother texture" },
      { value: "redness", label: "Calmer, less red skin" },
      { value: "dullness", label: "More radiance" },
    ],
  },
  {
    id: "routine",
    prompt: "How involved is your current routine?",
    options: [
      { value: "minimal", label: "Two or three steps" },
      { value: "moderate", label: "A considered five-step ritual" },
      { value: "devoted", label: "A full multi-step practice" },
    ],
  },
  {
    id: "sensitivity",
    prompt: "How does your skin respond to new products?",
    options: [
      { value: "tolerant", label: "Rarely reacts" },
      { value: "cautious", label: "Sometimes flares" },
      { value: "reactive", label: "Often reacts — I patch test" },
    ],
  },
];

router.get("/questions", async (req, res) => {
  try {
    res.json(QUESTIONS);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/submit", async (req, res) => {
  try {
    const { email, answers } = req.body;
    if (!email || !answers || typeof answers !== "object") {
      return res.status(400).json({ error: "Email and answers are required" });
    }
    const skinType = answers.skinType || "combination";
    const concern = answers.concern || "hydration";

    const result = await prisma.quizResult.create({
      data: {
        email,
        skinType,
        concerns: [concern],
        answers,
      },
    });

    // Match products to the diagnosed skin type / concern.
    let matches = await prisma.product.findMany({
      where: {
        OR: [{ skinTypes: { has: skinType } }, { concerns: { has: concern } }],
      },
      include: { brand: true },
      take: 8,
    });
    if (matches.length === 0) {
      matches = await prisma.product.findMany({
        include: { brand: true },
        take: 6,
      });
    }

    res.status(201).json({
      resultId: result.id,
      skinType,
      concern,
      matches,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;