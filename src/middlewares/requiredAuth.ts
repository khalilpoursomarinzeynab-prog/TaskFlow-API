import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../confige/env";
import { AppError } from "../utiles/AppError";
import { prisma } from "../confige/prisma";


export async function requiredAuth(req: Request, res: Response, next: NextFunction){
    try {

        function getAccessToken(req: Request) {
            const isProduction = process.env.NODE_ENV === "production";

            if (isProduction) {
                return (req as any).cookies?.accessToken;
            }
            const authHeader = req.headers.authorization;
            if (authHeader?.startsWith("Bearer ")) {
                return authHeader.slice("Bearer ".length);
            }
            const xToken = req.headers["x-access-token"];
            if (typeof xToken === "string" && xToken.length > 0) return xToken;

            return null;
        }
        const token = getAccessToken(req);
    
        if (!token) {
            throw new AppError("Unauthorized", 401);
        }


        const payload= jwt.verify(token, env.JWT_ACCESS_SECRET) as {sub:string, role:string}

        const user=await prisma.user.findUnique({
            where : {id:payload.sub},
            select :{ id: true, name: true, email: true, role: true, createdAt: true}
        })

        if (!user) {
            throw new AppError("Unauthorized", 401);
        }
            
           
    

        (req as any).user = user;
        next()
        
    } catch(err) {
         console.log("JWT ERROR:", err);
        next(new AppError("Unauthorized",401))
    }
}