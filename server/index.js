const express = require('express')
const app = express()
const port = 5000
const routers = require("./routes/route.js")
const cors = require('cors');
const cookipracer = require("cookie-parser")
app.use(
  cors({
    origin: "http://localhost:5173", // no trailing slash
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true, // allow cookies, authorization headers
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

app.use(cookipracer())
app.use("/db",routers)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
