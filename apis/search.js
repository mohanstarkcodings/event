const express = require("express");
const { queryDatabase } = require("../db.js");
const {
  authMiddleware,
  participantOnly,
  OrganizerOrAdmin,
} = require("../auth/authorisation.js");

const router = express.Router();

/* GET /events/search?keyword=node
   GET /events/search?keyword=workshop */
router.get("/",authMiddleware,async (req, res) => {
  try {
    const { keyword } = req.query;

    const sql = `
      SELECT *
      FROM events
      WHERE title LIKE ?
      OR description LIKE ?
      ORDER BY event_date ASC
    `;

    const searchKeyword = `%${keyword}%`;

    const events = await queryDatabase(sql, [searchKeyword, searchKeyword]);

    res.status(200).json(events);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Search failed",
    });
  }
});

/* GET /events/filter?category=CSE
   GET /events/filter?category=ECE
   GET /events/filter?category=MECH */
router.get("/filter", authMiddleware,async (req, res) => {
  try {
    const { category } = req.query;

    const sql = `
      SELECT *
      FROM events
      WHERE category = ?
      ORDER BY event_date ASC
    `;

    const events = await queryDatabase(sql, [category]);

    res.status(200).json(events);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Filter failed",
    });
  }
});

module.exports=router;