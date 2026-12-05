import { CreateCafeController } from '@application/useCase/cafe/createCafe/createCafeController';
import express from 'express';
import type { NextFunction, Request, Response, Router } from 'express';
import { FindAllCafeController } from '@application/useCase/cafe/findAllCafe/findAllCafeController';
import { FindAvgAmargorDoceController } from '@application/useCase/cafe/findAvgAmargorDoce/findAvgAmargorDoceController';

const cafeRouter: Router = express.Router();

cafeRouter.get('/findall', async (req: Request, res: Response, next: NextFunction) => {
    try {


        const controller = new FindAllCafeController();

        controller.handle(req, res);



    } catch (err: any) {
        next(err)
    }
});

cafeRouter.get('/findAmargorDoce', async (req: Request, res: Response, next: NextFunction) => {
    try {


        const controller = new FindAvgAmargorDoceController();

        controller.handle(req, res);



    } catch (err: any) {
        next(err)
    }
});

cafeRouter.post('/create', async (req: Request, res: Response, next: NextFunction) => {
    try {


        const controller = new CreateCafeController();

        await controller.handle(req, res);



    } catch (err: any) {
        next(err)
    }
});

export { cafeRouter };
