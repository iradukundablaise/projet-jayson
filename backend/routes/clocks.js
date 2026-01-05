
import { DataTypes } from "sequelize";
import express from "express";
import sequelize from "../config/database.js";

import Clock from "../models/Clock.js";
import User from "../models/user.js";
import { authenticateToken } from "../middleware/authMiddleware.js";
import { Op } from "sequelize";
import { Parser } from "json2csv";
import ExcelJS from "exceljs";
import fs from "fs";
import path from "path";


const router = express.Router();


// ➕ Créer une entrée clock
router.post('/', async (req, res) => {
  try {
    const clock = await Clock.create(req.body);
    res.status(201).json(clock);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// 📜 Récupérer toutes les entrées clock
router.get('/', async (req, res) => {
  try {
    const clocks = await Clock.findAll();
    res.json(clocks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔍 Récupérer une clock par ID
router.get('/:id', async (req, res) => {
  try {
    const clock = await Clock.findByPk(req.params.id);
    if (!clock) return res.status(404).json({ message: 'Clock not found' });
    res.json(clock);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✏️ Mettre à jour une clock
router.put('/:id', async (req, res) => {
  try {
    const clock = await Clock.findByPk(req.params.id);
    if (!clock) return res.status(404).json({ message: 'Clock not found' });
    await clock.update(req.body);
    res.json(clock);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ❌ Supprimer une clock
router.delete('/:id', async (req, res) => {
  try {
    const clock = await Clock.findByPk(req.params.id);
    if (!clock) return res.status(404).json({ message: 'Clock not found' });
    await clock.destroy();
    res.json({ message: 'Clock deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/clocks/clock-in
 * Enregistre l'arrivée d'un utilisateur.
 */
router.post("/clock-in", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    // Empêche de pointer deux fois sans clock-out
    const openClock = await Clock.findOne({ where: { userId, checkOut: null } });
    if (openClock) {
      return res
        .status(400)
        .json({ error: "You already have an active clock-in. Please clock out first." });
    }

    const newClock = await Clock.create({
      userId,
      checkIn: new Date(),
      checkOut: null,
    });

    res.status(201).json({
      message: "Clock-in recorded successfully!",
      clock: newClock,
    });
  } catch (error) {
    console.error("Clock-in error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * POST /api/clocks/clock-out
 * Ferme le dernier enregistrement ouvert (checkOut = now).
 */
router.post("/clock-out", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const openClock = await Clock.findOne({
      where: { userId, checkOut: null },
      order: [["checkIn", "DESC"]],
    });

    if (!openClock) {
      return res.status(400).json({ error: "No open clock-in found to clock out." });
    }

    openClock.checkOut = new Date();
    await openClock.save();

    // Calcul automatique de la durée travaillée (optionnel)
    const workedHours =
      (new Date(openClock.checkOut) - new Date(openClock.checkIn)) / (1000 * 60 * 60);

    res.json({
      message: "Clock-out recorded successfully!",
      workedHours: workedHours.toFixed(2),
      clock: openClock,
    });
  } catch (error) {
    console.error("Clock-out error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

/**
 * GET /api/clocks
 * Retourne l'historique de l'utilisateur connecté
 * (ou d’un autre utilisateur si manager + ?userId=...).
 */
router.get("/", authenticateToken, async (req, res) => {
  try {
    const requester = req.user; // { id, username, role, ... }
    const { userId } = req.query;

    // Si manager et userId spécifié -> récupérer pour cet utilisateur
    if (requester.role === "manager" && userId) {
      const clocks = await Clock.findAll({
        where: { userId },
        order: [["checkIn", "DESC"]],
      });
      return res.json(clocks);
    }

    // Sinon: retourne les clocks de l'utilisateur connecté
    const clocks = await Clock.findAll({
      where: { userId: requester.id },
      order: [["checkIn", "DESC"]],
    });
    res.json(clocks);
  } catch (error) {
    console.error("Erreur get /clocks:", error);
    res.status(500).json({ error: "Erreur interne du serveur" });
  }
});



/**
 * GET /api/clocks/stats
 * Statistiques globales (réservé aux managers)
 */
router.get("/stats", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "manager") {
      return res.status(403).json({ error: "Access denied — managers only." });
    }

    const clocks = await Clock.findAll();

    const totalUsers = new Set(clocks.map((c) => c.userId)).size;
    const totalClocks = clocks.length;

    const totalHours = clocks.reduce((sum, c) => {
      if (c.checkIn && c.checkOut) {
        const diff = (new Date(c.checkOut) - new Date(c.checkIn)) / (1000 * 60 * 60);
        return sum + diff;
      }
      return sum;
    }, 0);

    res.json({
      totalUsers,
      totalClocks,
      totalHours: totalHours.toFixed(2),
      message: "Statistiques générées avec succès !",
    });
  } catch (error) {
    console.error("Stats error:", error);
    res.status(500).json({ error: "Internal server error" });
  }

router.get("/summary", authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();

    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [day, week, month] = await Promise.all([
      Clock.findAll({ where: { userId, checkIn: { [Op.gte]: startOfDay }, status: "closed" } }),
      Clock.findAll({ where: { userId, checkIn: { [Op.gte]: startOfWeek }, status: "closed" } }),
      Clock.findAll({ where: { userId, checkIn: { [Op.gte]: startOfMonth }, status: "closed" } }),
    ]);

    const calcHours = (clocks) =>
      clocks.reduce((sum, c) => {
        if (c.checkIn && c.checkOut)
          return sum + (new Date(c.checkOut) - new Date(c.checkIn)) / 3600000;
        return sum;
      }, 0);

    res.json({
      message: "Total working time summary",
      totalDay: calcHours(day).toFixed(2),
      totalWeek: calcHours(week).toFixed(2),
      totalMonth: calcHours(month).toFixed(2),
    });
  } catch (error) {
    console.error("Summary error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// CSV export
router.get("/export/csv", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "manager") {
      return res.status(403).json({ error: "Access denied — managers only." });
    }

    const clocks = await Clock.findAll({ include: [{ model: User, attributes: ["username"] }] });
    const data = clocks.map((c) => ({
      username: c.User?.username || "N/A",
      checkIn: c.checkIn,
      checkOut: c.checkOut,
      status: c.status,
    }));

    const csv = new Parser().parse(data);
    res.header("Content-Type", "text/csv");
    res.attachment("clocks_export.csv");
    return res.send(csv);
  } catch (error) {
    console.error("CSV export error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Excel export
router.get("/export/excel", authenticateToken, async (req, res) => {
  try {
    if (req.user.role !== "manager") {
      return res.status(403).json({ error: "Access denied — managers only." });
    }

    const clocks = await Clock.findAll({ include: [{ model: User, attributes: ["username"] }] });

    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Clocks");

    sheet.columns = [
      { header: "Username", key: "username", width: 25 },
      { header: "Check In", key: "checkIn", width: 25 },
      { header: "Check Out", key: "checkOut", width: 25 },
      { header: "Status", key: "status", width: 15 },
    ];

    clocks.forEach((c) =>
      sheet.addRow({
        username: c.User?.username || "N/A",
        checkIn: c.checkIn,
        checkOut: c.checkOut,
        status: c.status,
      })
    );

    const filePath = path.join("./exports", `clocks_${Date.now()}.xlsx`);
    await workbook.xlsx.writeFile(filePath);

    res.download(filePath, (err) => {
      if (!err) fs.unlinkSync(filePath);
    });
  } catch (error) {
    console.error("Excel export error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});


});

export default router;

