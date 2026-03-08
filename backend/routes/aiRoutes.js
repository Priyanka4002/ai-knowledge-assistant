const express = require("express");
const router = express.Router();

const { askAI, getChatHistory, summarizeText } = require("../controllers/aiController");

router.post("/ask", askAI);
router.get("/history", getChatHistory);
router.post("/summarize", summarizeText);

module.exports = router;