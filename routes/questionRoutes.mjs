import express from "express";
import connectionPool from "../utils/db.mjs";

const router = express.Router();


// ✅ Create Question
router.post("/", async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title) {
      return res.status(400).json({ message: "Title is required" });
    }

    await connectionPool.query(
      `INSERT INTO questions (title, description, category)
       VALUES ($1,$2,$3)`,
      [title, description, category]
    );

    res.status(201).json({ message: "Question created successfully" });

  } catch (error) {
    res.status(500).json({ message: "Unable to create question" });
  }
});


// ✅ Get All Questions
router.get("/", async (req, res) => {
  try {
    const result = await connectionPool.query("SELECT * FROM questions");
    res.json({ data: result.rows });

  } catch {
    res.status(500).json({ message: "Unable to fetch questions" });
  }
});


// ✅ Get Question by ID
router.get("/:questionId", async (req, res) => {
  try {
    const { questionId } = req.params;

    const result = await connectionPool.query(
      "SELECT * FROM questions WHERE id=$1",
      [questionId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Question not found" });
    }

    res.json({ data: result.rows[0] });

  } catch {
    res.status(500).json({ message: "Unable to fetch question" });
  }
});


// ✅ Update Question
router.put("/:questionId", async (req, res) => {
  try {
    const { questionId } = req.params;
    const { title, description } = req.body;

    await connectionPool.query(
      `UPDATE questions
       SET title=$1, description=$2, updated_at=NOW()
       WHERE id=$3`,
      [title, description, questionId]
    );

    res.json({ message: "Question updated successfully" });

  } catch {
    res.status(500).json({ message: "Unable to update question" });
  }
});


// ✅ Delete Question
router.delete("/:questionId", async (req, res) => {
  try {
    const { questionId } = req.params;

    await connectionPool.query(
      "DELETE FROM questions WHERE id=$1",
      [questionId]
    );

    res.json({ message: "Question deleted successfully" });

  } catch {
    res.status(500).json({ message: "Unable to delete question" });
  }
});


// ✅ Search Question
router.get("/search/query", async (req, res) => {
  try {
    const { title, category } = req.query;

    const result = await connectionPool.query(
      `SELECT * FROM questions
       WHERE title ILIKE $1 OR category ILIKE $2`,
      [`%${title || ""}%`, `%${category || ""}%`]
    );

    res.json({ data: result.rows });

  } catch {
    res.status(500).json({ message: "Unable to fetch questions" });
  }
});

// ✅ Vote Question
router.post("/:questionId/vote", async (req, res) => {
    try {
      const { questionId } = req.params;
      const { vote } = req.body;
  
      if (vote !== 1 && vote !== -1) {
        return res.status(400).json({ message: "Invalid vote value" });
      }
  
      const result = await connectionPool.query(
        `UPDATE questions
         SET vote_score = vote_score + $1
         WHERE id=$2
         RETURNING *`,
        [vote, questionId]
      );
  
      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Question not found" });
      }
  
      res.status(200).json({
        message: "Vote on question recorded successfully"
      });
  
    } catch {
      res.status(500).json({ message: "Unable to vote question" });
    }
  });

export default router;
