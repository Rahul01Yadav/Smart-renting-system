const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.register = async (req,res)=>{
  const { email, password } = req.body;

  const hash = await bcrypt.hash(password,10);
  const admin = new Admin({ email, password: hash });

  await admin.save();
  res.json(admin);
};

exports.login = async (req,res)=>{
  const { email,password } = req.body;

  const admin = await Admin.findOne({ email });
  if(!admin) return res.status(400).send("User not found");

  const valid = await bcrypt.compare(password,admin.password);
  if(!valid) return res.status(400).send("Wrong password");

  const token = jwt.sign({ id: admin._id }, "secret", { expiresIn:"1d" });

  res.json({ token });
};