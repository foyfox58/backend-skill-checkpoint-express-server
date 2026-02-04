import express from "express";
import connectionPool from "../utils/db.mjs";

const router = express.Router();


// ✅ Create Answer
router.post("/:questionId/answers", async (req, res) => {
  try {
    const { questionId } = req.params;
    const { content } = req.body;

    if (!content || content.length > 300) {
      return res.status(400).json({ message: "Invalid content" });
    }

    await connectionPool.query(
      `INSERT INTO answers (question_id, content)
       VALUES ($1,$2)`,
      [questionId, content]
    );

    res.status(201).json({ message: "Answer created successfully" });

  } catch {
    res.status(500).json({ message: "Unable to create answer" });
  }
});


// ✅ Get Answers of Question
router.get("/:questionId/answers", async (req, res) => {
  try {
    const { questionId } = req.params;

    const result = await connectionPool.query(
      `SELECT * FROM answers WHERE question_id=$1`,
      [questionId]
    );

    res.json({ data: result.rows });

  } catch {
    res.status(500).json({ message: "Unable to fetch answers" });
  }
});

// ✅ Delete All Answers of Question
router.delete("/:questionId/answers", async (req, res) => {
    try {
      const { questionId } = req.params;
  
      await connectionPool.query(
        `DELETE FROM answers WHERE question_id=$1`,
        [questionId]
      );
  
      res.status(200).json({
        message: "All answers for the question have been deleted successfully"
      });
  
    } catch {
      res.status(500).json({ message: "Unable to delete answers" });
    }
  });
  
  
  // ✅ Vote Answer
  router.post("/answers/:answerId/vote", async (req, res) => {
    try {
      const { answerId } = req.params;
      const { vote } = req.body;
  
      if (vote !== 1 && vote !== -1) {
        return res.status(400).json({ message: "Invalid vote value" });
      }
  
      const result = await connectionPool.query(
        `UPDATE answers
         SET vote_score = vote_score + $1
         WHERE id=$2
         RETURNING *`,
        [vote, answerId]
      );
  
      if (result.rows.length === 0) {
        return res.status(404).json({ message: "Answer not found" });
      }
  
      res.status(200).json({
        message: "Vote on answer recorded successfully"
      });
  
    } catch {
      res.status(500).json({ message: "Unable to vote answer" });
    }
  });

export default router;
