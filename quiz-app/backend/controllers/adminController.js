exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;
  const adminEmail = process.env.ADMIN_EMAIL || "admin@gmail.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "1234";

  if (email === adminEmail && password === adminPassword) {
    return res.json({ message: "Login Success" });
  }

  return res.status(401).json({ message: "Invalid credentials" });
};
