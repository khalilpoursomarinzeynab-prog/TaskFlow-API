import  express  from "express";

export const app = express()


import cors from "cors"
import morgan from "morgan"
import cookieParser from "cookie-parser"
import { authRouter } from "./routes/auth.rout";
import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";
import { usersRouter } from "./routes/users.rout";


//test for connect to db correctlly
import { prisma } from "./config/prisma";
import { tasksRouter } from "./routes/tasks.rout";
app.get("/checkDB", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

//global middlewares
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

//rout-level middleware
app.use("/auth" , authRouter)

app.use("/tasks" , tasksRouter)

app.use("/users",usersRouter)


//errorHandler middleware
app.use(notFound);
app.use(errorHandler);

