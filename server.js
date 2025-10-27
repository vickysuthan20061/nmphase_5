const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Route to handle form submission
app.post("/contact", (req, res) => {
  const data = req.body;
  console.log("Received Data:", data);

  // Example validation
  if (!data.name || !data.email || !data.message) {
    return res.json({ success: false, message: "Please fill all required fields." });
  }

 
  res.json({ success: true, message: "Form submitted successfully!" });
});

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
