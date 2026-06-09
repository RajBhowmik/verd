import { Router } from "express";
import prisma from "../config/db.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", requireAuth, async (req, res) => {
  try {
    // Scope strictly to brands owned by the requesting user.
    const brand = await prisma.brand.findFirst({
      where: { userId: req.user.id },
      include: { products: true },
    });

    if (!brand) {
      return res.json({ hasBrand: false });
    }

    const orders = await prisma.order.findMany({
      where: { brandId: brand.id },
      orderBy: { createdAt: "asc" },
    });

    const unitsSold = orders.reduce((s, o) => s + o.units, 0);
    const revenue = orders.reduce((s, o) => s + o.revenue, 0);
    const repeatOrders = orders.filter((o) => o.repeat).length;
    const abandoned = orders.filter((o) => o.abandoned).length;
    const totalCarts = orders.length + abandoned;
    const repeatRate = orders.length ? Math.round((repeatOrders / orders.length) * 100) : 0;
    const abandonRate = totalCarts ? Math.round((abandoned / totalCarts) * 100) : 0;

    // Cart abandonment by skin type.
    const bySkin = {};
    for (const o of orders) {
      bySkin[o.skinType] = bySkin[o.skinType] || { skinType: o.skinType, orders: 0, abandoned: 0 };
      bySkin[o.skinType].orders += 1;
      if (o.abandoned) bySkin[o.skinType].abandoned += 1;
    }
    const abandonmentBySkin = Object.values(bySkin).map((r) => ({
      skinType: r.skinType,
      rate: r.orders ? Math.round((r.abandoned / r.orders) * 100) : 0,
    }));

    // Revenue-share series grouped by month (Verdé takes 12%).
    const monthly = {};
    for (const o of orders) {
      const key = o.createdAt.toISOString().slice(0, 7);
      monthly[key] = (monthly[key] || 0) + o.revenue;
    }
    const revenueSeries = Object.entries(monthly)
      .sort()
      .map(([month, gross]) => ({
        month,
        gross: Math.round(gross),
        yourShare: Math.round(gross * 0.88),
        verdeShare: Math.round(gross * 0.12),
      }));

    // Sell-through table by product.
    const byProduct = {};
    for (const o of orders) {
      byProduct[o.productId] = byProduct[o.productId] || { units: 0, revenue: 0 };
      byProduct[o.productId].units += o.units;
      byProduct[o.productId].revenue += o.revenue;
    }
    const sellThrough = brand.products.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      units: byProduct[p.id]?.units || 0,
      revenue: Math.round(byProduct[p.id]?.revenue || 0),
    }));

    res.json({
      hasBrand: true,
      brand: { id: brand.id, name: brand.name },
      stats: { unitsSold, revenue: Math.round(revenue), repeatRate, abandonRate },
      abandonmentBySkin,
      revenueSeries,
      sellThrough,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;