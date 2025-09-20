import express from "express";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "./config";
import { authMiddleware } from "./middleware";
import { CreateUserSchema } from "common/types";
import { prismaClient } from "db/client";

const app = express();

app.use(express.json());

app.post("/signup", async (req: Request, res: Response) => {

    const parsedData = CreateUserSchema.safeParse(req.body);
    if (!parsedData.success) {
        return res.json({
            message: "Incorrect inputs"
        });
    };
    try {
        await prismaClient.user.create({
            data: {
                email: parsedData.data?.username,
                password: parsedData.data?.password,
                name: parsedData.data?.name
            }
        })

        res.json({
            userId: "123"
        });
    } catch (e) {
        res.status(411).json({
            message: "User already exists with this username."
        })
    }
});

app.post("/signin", (req: Request, res: Response) => {

    const userId = 1;
    const token = jwt.sign({
        userId
    }, JWT_SECRET);
    res.json({
        token
    })

})

app.post("/room", authMiddleware, (req: Request, res: Response) => {
    res.json({
        roomId: 123
    })
})

app.listen(3001);