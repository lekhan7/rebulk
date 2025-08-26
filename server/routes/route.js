const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer")
const jwts = require("jsonwebtoken")
const bcrypts = require("bcryptjs");
const dontenv = require("dotenv")
const { OpenAI } = require("openai");
const { Signup, Querys, Resumebuild } = require('../modules/database.js');
dontenv.config();
// Add new document




const prompts = {
  Achevment: "Write 3-4 strong resume achievements.",
  jobrole: "Generate a professional job title and experience summary.",
  skills: "Suggest a list of relevant technical and soft skills based on the user data.",
  hobbie: "List 3-4 personable yet professional hobbies for a resume."
};

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.API_KEY, // Replace with your real key

});
// Example: clean AI response
const cleanResponse = (response) => {
  return response
    .split("\n")               // split into lines
    .filter(line => line.trim().startsWith("1.") || line.trim().match(/^\d\./))
    .join("\n");               // keep only numbered bullets
};

// Usage


router.post('/askai', async (req, res) => {
  const { field, data } = req.body;
  let prompt = `${prompts[field] || "Generate resume text for " + field}.
User profile: ${JSON.stringify(data, null, 2)}`;

  for (const [field, value] of Object.entries(data)) {
    prompt += `${field.toUpperCase()}:\n${JSON.stringify(value, null, 2)}\n\n`;
  }
  try {
    const askai = await openai.chat.completions.create({
      model: "deepseek/deepseek-r1:free",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 5000
    });

    console.log("AI raw response:", askai);



    if (askai.error) {
      return res.status(500).json({ error: askai.error.message });
    }

    let text = askai.choices?.[0]?.message?.content || "No response from AI";


    text = text.replace(/\*\*/g, "");
    text = text.replace(/[!@#$%^&_><?/|\\`~]/g, "");
    text = text.replace(/^\s*[-*]\s*/gm, "• ");
    res.json({ text });

  } catch (error) {
    console.error("AI request failed:", error);
    res.status(500).json({ error: "Some problem in your db/AI request" });
  }
});

router.post('/api/signup', async (req, res) => {
  try {
    const signupdata = new Signup(req.body)
    const salt = await bcrypts.genSalt(10);
    signupdata.password = await bcrypts.hash(signupdata.password, salt);

    await signupdata.save();
    console.log("Document saved successfully");
    res.status(200).send(signupdata);
  } catch (error) {
    console.log(error);
    res.status(500).send("Error saving example");
  }
});
router.post('/loginuser', async (req, res) => {
  try {
    const { email, password } = req.body; // 1. Check if user exists 
    const user = await Signup.findOne({ email });
    if (!user) { return res.status(404).json({ message: "User does not exist" }); } // 2. Compare password 
    const isMatch = await bcrypts.compare(password, user.password);
    if (!isMatch) { return res.status(400).json({ message: "Invalid credentials" }); }
    const token = jwts.sign({ userID: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, { httpOnly: true, secure: false, sameSite: "lax", })
    res.status(200).json({ message: "Login successful", token, });
  }
  catch (error) {
    console.error(error); res.status(500).json({ message: "Server error" });
  }
});

router.post('/resbuild', async (req, res) => {
  try {
    const resumedata = new Resumebuild(req.body)

    await resumedata.save();
    console.log("Document saved successfully");
    res.status(200).send(resumedata);
  } catch (error) {
    console.log(error);
    res.status(500).send("Error saving example");
  }
});

router.post('/resbuild', async (req, res) => {
  try {
    const resumedata = new Resumebuild(req.body)

    await resumedata.save();
    console.log("Document saved successfully");
    res.status(200).send(resumedata);
  } catch (error) {
    console.log(error);
    res.status(500).send("Error saving example");
  }
});


router.put('/resbuild/:email', async (req, res) => {
  try {
    const editresume = await Resumebuild.findOneAndUpdate(
      { email: req.params.email },   // find by email
      { $set: req.body },            // update with new data
      { new: true, runValidators: true }
    );
    if (!editresume) {
      return res.status(404).json({ message: "Resume not found" });
    }
    res.json(editresume);
  }

  catch (err) {
    console.log("❌ Error updating resume:", err.message);
    res.status(401).json({ error: err.message });
  }
});


router.post("/send-email", async (req, res) => {
  try {
    const { username, email, query } = req.body;
    const emails = new Querys(req.body)


    let transporter = nodemailer.createTransport({
      service: "gmail", // using Gmail
      auth: {
        user: "karumbaiahktl@gmail.com", // 👉 replace with your Gmail
        pass: "pvlr laae cmlx oqtl",   // 👉 replace with App Password (not your real password)
      },
    });

    // 2. Create the email content
    let mailOptions = {
      from: email, // sender (user who fills the form)
      to: "karumbaiahktl@gmail.com", // your inbox where you want queries
      subject: `New Contact Query from ${username}`,
      text: `You got a new query!\n\nName: ${username}\nEmail: ${email}\n\nMessage:\n${query}`,
    };


    await transporter.sendMail(mailOptions);
    await emails.save()
    console.log("query sent successfully");
    res.status(200).json({ success: true, message: "Email sent successfully!" });
  } catch (error) {
    console.error("Error sending email:", error);
    res.status(500).json({ success: false, message: "Failed to send email" });
  }
});



router.post("/getuserdetails", async (req, res) => {
  try {
    const gettoken = req.cookies.token; // ✅ correct

    if (!gettoken) {
      res.status(401).send("oh no thereis no token")


    }

    const decode = jwts.verify(gettoken, process.env.JWT_SECRET)
    const user = await Signup.findById(decode.userID);

    if (!user) {
      res.status(400).send("nooooo user")
    }
    res.status(200).json(user)
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
})


router.post("/logout", async (req, res) => {

  try {
    res.cookie(
      "token", "", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",

      expires: new Date(0),
    })
    res.status(200).json({ message: "Logout successfully" })

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
})

// Get all documents
router.get("/get", async (req, res) => {
  try {
    const gotemails = await Querys.find()
    res.status(200).send(gotemails)
  } catch (error) {
    console.log(error);
    res.status(500).send("Error fetching examples");
  }
});

// get resume of logged-in user
router.get("/resume/:email", async (req, res) => {
  try {
    const resume = await Resumebuild.findOne({ email: req.params.email });
    if (!resume) {
      return res.status(404).json({ message: "No resume found" });
    }
    res.json(resume);
    // res.download(resume)
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


router.get("/get/user", async (req, res) => {
  try {
    const gotuser = await Signup.find()
    res.status(200).send(gotuser)
  } catch (error) {
    console.log(error);
    res.status(500).send("Error fetching examples");
  }
});
module.exports = router;
