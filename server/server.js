const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const User = require("./models/User");

const app = express();

app.use(express.json());
app.use(cors());


// ======================
// DATABASE CONNECTION
// ======================

mongoose.connect("mongodb://127.0.0.1:27017/DevConnectDB")

.then(() => console.log("MongoDB Connected"))

.catch((err) => console.log(err));


// ======================
// SIGNUP API
// ======================

app.post("/signup", async (req, res) => {

  const user = new User(req.body);

  await user.save();

  res.json({
    message: "Signup Successful"
  });

});


// ======================
// LOGIN API
// ======================

app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if(user){

    res.json({
      success:true,
      user
    });

  } else {

    res.json({
      success:false,
      message:"Invalid Credentials"
    });

  }

});


// ======================
// UPDATE USER API
// ======================

app.put("/update-user/:id", async (req, res) => {

  const { name, email, contact, semester, project } = req.body;

  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    { name, email, contact, semester, project },
    { new: true }
  );

  res.json({
    success: true,
    message: "User Updated Successfully",
    user: updatedUser
  });

});


// ======================
// DELETE ACCOUNT API
// ======================

app.delete("/delete-account/:id", async (req, res) => {

  await User.findByIdAndDelete(req.params.id);

  res.json({
    message:"Account Deleted"
  });

});




// SERVER
app.listen(5000, () => {

  console.log("Server Running on Port 5000");

});