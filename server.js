require("dotenv").config();
const express = require("express");
const app = express();
const sequelize = require("./config/db");

const authRoutes = require("./modules/auth/auth.routes");
const allergyRoutes = require("./modules/auth/allergyroute");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/allergies", allergyRoutes);



const PORT = process.env.PORT || 5000;
sequelize.sync({})
.then(()=>{
  console.log("database sync successfully");
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

})
.catch(err=>console.log("error"+err));
