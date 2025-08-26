import jwt from "jsonwebtoken";
import "dotenv/config";

const userAuth = async (req, res, next) => {
  const userToken = req.headers.authorization;

  if (userToken) {
    const token = userToken.split(" ")[1];
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY)
    req.userId = decodedToken.id;
    next()
  } else {
    return res.status(403).json({ success: false, message: "UnAuthorized" })
  }


}

export default userAuth;