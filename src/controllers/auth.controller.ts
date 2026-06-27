import { Request,Response,NextFunction } from "express"
import { authServise } from "../services/auth.service"


export const authController={
    register:async(req: Request, res:Response, next: NextFunction)=>{
        try {
            const result = await authServise.register(req.body)
           handleTokenResponse(res, result.accessToken);
            res.status(201).json({message: "user succesfuly registered", result:result.user})
        } catch (e) {
            next(e)
        }
    },
    login:async(req: Request, res:Response, next: NextFunction)=>{
        try {
            const result= await authServise.login(req.body)
            handleTokenResponse(res, result.accessToken);
            res.status(200).json({message:"user succesfuly loged in", result:result.user})
        } catch (e) {
            next(e)
        }
    },
    me:async(req: Request, res:Response, next: NextFunction)=>{
    
        res.status(200).json({message:true, user:(req as any).user})
      
    },
    healthCheck:async(req: Request, res:Response, next: NextFunction)=>{
    
        res.status(200).json({message:"Every thing is right"})
      
    },
}

const handleTokenResponse = (res: Response, accessToken: string) => {
    const isProduction = process.env.NODE_ENV === 'production';
    console.log(process.env.NODE_ENV);

    if (isProduction) {
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: true,      // Required for HTTPS in production
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            path: "/"
        });
    } else {
        res.setHeader("x-access-token", accessToken);
         res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: false,     // Disabled for local development (HTTP)
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        });
    }
}