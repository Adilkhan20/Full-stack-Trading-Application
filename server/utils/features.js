import jwt from "jsonwebtoken";

export const sendCookie = async (User, res) => {
  console.log("database users result is ", User.role);
  const token = jwt.sign({ id: User.id, role: User.role }, "Adilkhan", {
    expiresIn: "15m",
  });
  res
    .status(200)
    .cookie("token", token, {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    })
    .json({ success: true, User });
};
