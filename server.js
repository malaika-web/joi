const express = require("express");
require("dotenv").config();
const Joi = require("joi");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 7000;
const APP_NAME = process.env.APP_NAME || "My Express App";

const userSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  password: Joi.string()
    .min(6)
    .pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)
    .required()
});

app.get("/", (req, res) => {
  res.send(`Welcome to ${APP_NAME}`);
});

app.post("/register", (req, res) => {
  const { error } = userSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      success: false,
      message: error.details[0].message
    });
  }

  res.json({
    success: true,
    message: "User registered successfully",
    data: req.body
  });
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} server running on port ${PORT}`);
});
