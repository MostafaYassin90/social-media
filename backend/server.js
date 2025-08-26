import express from "express";
import cors from "cors";
import connectDB from "./config/connectDB.js";
// import { inngest, functions } from "./inngest/index.js";
import userRouter from "./router/userRouter.js";
import postRouter from "./router/postRouter.js";
import storyRouter from "./router/storyRouter.js";
import messageRouter from "./router/messageRouter.js";
import "dotenv/config";

// App
const app = express();
const port = process.env.PORT || "4000";

// Config
await connectDB()

// Middlewares
app.use(express.json());
app.use(cors());


// End Points
// app.use("/api/inngest", serve({ client: inngest, functions }));
app.use("/api/user", userRouter);
app.use("/api/post", postRouter);
app.use("/api/story", storyRouter);
app.use("/api/message", messageRouter)
app.get("/", (req,res) => {
  res.send("API is Working...")
})


// listen
app.listen(port, () => {
  console.log(`Server Is Running On Port ${port}`)
})
