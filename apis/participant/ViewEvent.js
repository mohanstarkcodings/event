const express = require("express");
const { queryDatabase } = require("../../db.js");
const {
  authMiddleware,
  participantOnly,
} = require("../../auth/authorisation.js");

const router = express.Router();

// View All Events (GET /participant/viewevent/events?page=1&limit=10)
router.get("/events",authMiddleware,participantOnly, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const offset = (page - 1) * limit;

    /* Total Records */
    const totalResult = await queryDatabase(
      "SELECT COUNT(*) AS total FROM events",
    );

    const totalRecords = totalResult[0].total;

    /* Paginated Data */
    const sql = `
      SELECT
        id,
        title,
        description
      FROM events
      ORDER BY id ASC
      LIMIT ?
      OFFSET ?
    `;

    const events = await queryDatabase(sql, [limit, offset]);

    res.status(200).json({
      page,
      limit,
      totalRecords,
      totalPages: Math.ceil(totalRecords / limit),
      data: events,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch events",
    });
  }
});

// View Event Details (GET /participant/viewevent/events/:eventId)
router.get("/events/:eventId",authMiddleware,participantOnly,async (req, res) => {
  try {
    const { eventId } = req.params;

    const sql = `
      SELECT
        id,
        title,
        description,
        event_date,
        event_time,
        venue,
        capacity
      FROM events
      WHERE id = ?
    `;

    const event = await queryDatabase(sql, [eventId]);

    if (event.length === 0) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json(event[0]);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch event details",
    });
  }
});

module.exports = router;
