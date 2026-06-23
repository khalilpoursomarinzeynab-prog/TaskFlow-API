import  express  from "express";

export const app = express()


//test for connect to db correctlly
import { prisma } from "./confige/prisma";
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});
