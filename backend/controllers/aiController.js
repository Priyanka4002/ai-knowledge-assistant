const axios = require("axios");
const Chat = require("../models/Chat");

exports.askAI = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        success: false,
        error: "Question is required"
      });
    }

    const response = await axios.post(
      "https://router.huggingface.co/v1/chat/completions",
      {
        model: "meta-llama/Meta-Llama-3-8B-Instruct",
        messages: [
          {
            role: "user",
            content: question
          }
        ],
        max_tokens: 200,
        temperature: 0.7
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const answer = response.data.choices[0].message.content;

    const chat = new Chat({
  userId: req.user?.id || null,
  question,
  answer
});

    await chat.save();

    res.json({
      success: true,
      question,
      answer
    });

  } catch (error) {

    console.log("AI ERROR:", error.response?.data || error.message);

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message
    });

  }

};
exports.getChatHistory = async (req, res) => {
  try {

    const chats = await Chat.find()
      .sort({ createdAt: -1 })
      .limit(20);

    res.json({
      success: true,
      chats
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }
};

exports.summarizeText = async (req, res) => {
  try {

    const { text } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        error: "Text is required"
      });
    }

    const response = await axios.post(
      "https://router.huggingface.co/v1/chat/completions",
      {
        model: "meta-llama/Meta-Llama-3-8B-Instruct",
        messages: [
          {
            role: "system",
            content: "Summarize the following text in a concise way."
          },
          {
            role: "user",
            content: text
          }
        ],
        max_tokens: 150
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const summary = response.data.choices[0].message.content;

    res.json({
      success: true,
      summary
    });

  } catch (error) {

    console.log("SUMMARIZATION ERROR:", error.response?.data || error.message);

    res.status(500).json({
      success: false,
      error: error.response?.data || error.message
    });

  }
};