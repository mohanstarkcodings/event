const express = require("express");
const { queryDatabase } = require("../../db.js");
const {
  authMiddleware,
  participantOnly,
} = require("../../auth/authorisation.js");

const router = express.Router();

// Register For Event (POST /participant/registration)
router.post("/",authMiddleware,participantOnly, async (req, res) => {
  try {
    const { participant_id, event_id } = req.body;

    const sql = `INSERT INTO registrations (participant_id, event_id) VALUES (?, ?)`;

    const result = await queryDatabase(sql, [participant_id, event_id]);

    res.status(201).json({
      message: "Registration successful",
      registration_id: result.insertId,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Registration failed",
    });
  }
});

// View My Registrations (GET /participant/registration/my)
router.get("/my", authMiddleware,participantOnly,async (req, res) => {
  try {
    const participant_id = req.user.id;

    const sql = `
      SELECT
        r.id AS registration_id,
        e.id AS event_id,
        e.title,
        r.status
      FROM registrations r
      INNER JOIN events e
      ON r.event_id = e.id
      WHERE r.participant_id = ?
      ORDER BY r.id ASC
    `;

    const registrations = await queryDatabase(sql, [participant_id]);

    res.status(200).json(registrations);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch registrations",
    });
  }
});

// Cancel Registration (DELETE /participant/registration/:registrationId)
router.delete("/:registrationId", authMiddleware,participantOnly,async (req, res) => {
  try {
    const { registrationId } = req.params;

    const sql = `UPDATE registrations SET status = 'cancelled' WHERE id = ?`;

    const result = await queryDatabase(sql, [registrationId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    res.status(200).json({
      message: "Registration cancelled",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Cancellation failed",
    });
  }
});

// View Registration Count (GET /organiser/registrationmonitor/:eventId/count)
router.get("/:eventId/count",authMiddleware, participantOnly, async (req, res) => {
  try {
    const { eventId } = req.params;

    const sql = `
      SELECT
        COUNT(*) AS total_registrations
      FROM registrations
      WHERE event_id = ?
      AND status = 'registered'
    `;

    const result = await queryDatabase(sql, [eventId]);

    res.status(200).json({
      event_id: Number(eventId),
      total_registrations: result[0].total_registrations,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch registration count",
    });
  }
});

module.exports = router;
