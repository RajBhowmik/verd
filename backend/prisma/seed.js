import bcrypt from "bcryptjs";
import prisma from "../config/db.js";

async function main() {
  const count = await prisma.brand.count();
  if (count > 0) {
    console.log("Seed skipped — data already present.");
    return;
  }

  const passwordHash = await bcrypt.hash("demo1234", 10);
  const owner = await prisma.user.create({
    data: {
      email: "founder@evergreenbotanics.com",
      passwordHash,
      name: "Mara Okafor",
      role: "brand",
    },
  });

  const brandsData = [
    {
      name: "Evergreen Botanics",
      tagline: "Cold-pressed barrier repair",
      founderName: "Mara Okafor",
      heroSku: "Marula Repair Serum",
      imageSeed: "evergreen",
      story:
        "Mara built Evergreen Botanics in her Lagos kitchen after years reformulating around her sister's reactive skin. Every batch is cold-pressed in small runs, traceable to the farm.",
      userId: owner.id,
    },
    {
      name: "Lune & Clay",
      tagline: "Mineral-forward minimalism",
      founderName: "Sofia Reyes",
      heroSku: "Kaolin Resurfacing Mask",
      imageSeed: "luneclay",
      story:
        "A chemist and a ceramicist walked into a lab. Lune & Clay distills skincare to a handful of mineral actives — nothing performative, nothing extra.",
    },
    {
      name: "North Meridian",
      tagline: "Clinical clean for oily skin",
      founderName: "Devon Hale",
      heroSku: "Niacinamide Balancing Fluid",
      imageSeed: "northmeridian",
      story:
        "Devon spent a decade in dermatology research before launching North Meridian — clinically dosed actives, fragrance-free, built for skin that breaks out under everything else.",
    },
    {
      name: "Wild Yarrow",
      tagline: "Adaptogenic glow rituals",
      founderName: "Priya Nair",
      heroSku: "Yarrow Dew Oil",
      imageSeed: "wildyarrow",
      story:
        "Wild Yarrow grew from Priya's herbalist grandmother's notebooks — adaptogenic botanicals reformulated for modern, dehydrated, screen-tired skin.",
    },
  ];

  const skinTypes = ["dry", "oily", "combination", "sensitive", "normal"];
  const concerns = ["hydration", "barrier", "acne", "texture", "redness", "dullness"];

  for (const b of brandsData) {
    const brand = await prisma.brand.create({ data: b });
    const productNames = [
      [`${b.heroSku}`, 48],
      [`${b.name} Daily Cleanser`, 28],
      [`${b.name} Overnight Cream`, 56],
    ];
    const products = [];
    for (let i = 0; i < productNames.length; i++) {
      const [name, price] = productNames[i];
      const p = await prisma.product.create({
        data: {
          name,
          price,
          description:
            "Formulated in small batches with traceable, clean-certified actives. No slotting-shelf compromises.",
          skinTypes: [skinTypes[i % skinTypes.length], skinTypes[(i + 2) % skinTypes.length]],
          concerns: [concerns[i % concerns.length], concerns[(i + 3) % concerns.length]],
          imageSeed: `${b.imageSeed}-${i}`,
          brandId: brand.id,
        },
      });
      products.push(p);
    }

    // Generate sell-through orders for the owner brand only.
    if (b.userId) {
      for (let i = 0; i < 60; i++) {
        const p = products[i % products.length];
        await prisma.order.create({
          data: {
            brandId: brand.id,
            productId: p.id,
            units: 1 + (i % 3),
            revenue: p.price * (1 + (i % 3)),
            skinType: skinTypes[i % skinTypes.length],
            repeat: i % 4 === 0,
            abandoned: i % 6 === 0,
          },
        });
      }
      await prisma.report.createMany({
        data: [
          {
            brandId: brand.id,
            quarter: "Q1 2025",
            title: "Barrier-repair demand surges in dry-skin cohort",
            summary:
              "Quiz respondents flagging 'barrier' concern grew quarter over quarter; your Marula Repair Serum over-indexed in the dry and sensitive segments.",
            locked: false,
          },
          {
            brandId: brand.id,
            quarter: "Q4 2024",
            title: "Holiday gifting lifted first-time trial",
            summary:
              "First-time buyers spiked over the gifting window with strong repeat conversion into January.",
            locked: false,
          },
          {
            brandId: brand.id,
            quarter: "Q2 2025",
            title: "Preview — texture & resurfacing signal",
            summary: "This report unlocks at the start of the quarter for current subscribers.",
            locked: true,
          },
        ],
      });
    }
  }

  const today = new Date();
  const events = [
    { metro: "New York, NY", venue: "SoHo Pop-Up Gallery", offset: 14, posStatus: "ready" },
    { metro: "Los Angeles, CA", venue: "Abbot Kinney Studio", offset: 28, posStatus: "ready" },
    { metro: "Austin, TX", venue: "South Congress Loft", offset: 42, posStatus: "pending" },
    { metro: "Chicago, IL", venue: "Fulton Market Hall", offset: 60, posStatus: "ready" },
  ];
  for (const e of events) {
    await prisma.popupEvent.create({
      data: {
        metro: e.metro,
        venue: e.venue,
        date: new Date(today.getTime() + e.offset * 86400000),
        posStatus: e.posStatus,
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());