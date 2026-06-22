const express = require("express");
const { queryDatabase } = require("../../db.js");
const {
  authMiddleware,
  OrganizerOrAdmin,
} = require("../../auth/authorisation.js");

const router = express.Router();

// Create Event (POST /organiser/eventmanagement)
router.post("/",authMiddleware, OrganizerOrAdmin, async (req, res) => {
  try {
    const { title, description, event_date, event_time, venue, capacity } =
      req.body;

    const organizer_id = req.user.id;

    const sql = `
      INSERT INTO events
      (
        title,
        description,
        event_date,
        event_time,
        venue,
        capacity,
        organizer_id
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const result = await queryDatabase(sql, [
      title,
      description,
      event_date,
      event_time,
      venue,
      capacity,
      organizer_id,
    ]);

    res.status(201).json({
      message: "Event created successfully",
      event_id: result.insertId,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to create event",
    });
  }
});

// Update Event (PUT /organiser/eventmanagement/:eventId)
router.put("/:eventId",authMiddleware, OrganizerOrAdmin, async (req, res) => {
  try {
    const { eventId } = req.params;

    const { title, description, event_date, event_time, venue, capacity } =
      req.body;

    const sql = `
      UPDATE events
      SET
        title = ?,
        description = ?,
        event_date = ?,
        event_time = ?,
        venue = ?,
        capacity = ?
      WHERE id = ?
    `;

    const result = await queryDatabase(sql, [
      title,
      description,
      event_date,
      event_time,
      venue,
      capacity,
      eventId,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event updated successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to update event",
    });
  }
});

// Delete Event (DELETE /organiser/eventmanagement/:eventId)
router.delete("/:eventId",authMiddleware, OrganizerOrAdmin, async (req, res) => {
  try {
    const { eventId } = req.params;

    const sql = `
      DELETE FROM events
      WHERE id = ?
    `;

    const result = await queryDatabase(sql, [eventId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Event not found",
      });
    }

    res.status(200).json({
      message: "Event deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to delete event",
    });
  }
});

// View All Created Events (GET /organiser/eventmanagement/viewevents) or (GET /organiser/eventmanagement/viewevents?page=2)
router.get("/viewevents",authMiddleware,OrganizerOrAdmin, async (req, res) => {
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
router.get("/events/:eventId",authMiddleware,OrganizerOrAdmin,async (req, res) => {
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

router.get("/myevents", authMiddleware,OrganizerOrAdmin, async (req, res) => {
  try {
    const organizer_id = req.user.id;

    const sql = `
        SELECT
          id,
          title,
          event_date,
          venue,
          category
        FROM events
        WHERE organizer_id = ?
        ORDER BY event_date ASC
      `;

    const events = await queryDatabase(sql, [organizer_id]);

    res.status(200).json(events);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch events",
    });
  }
});

module.exports = router;
