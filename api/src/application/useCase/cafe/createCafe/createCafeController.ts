import { Prisma } from "@core/repository/Prisma";
import { BadRequestError } from "@helpers/errors";
import { Request, Response } from "express";


interface cafeBodyRequest {
    dia: Date;
    nome: string;
    quantidade_cafe: number;
    moagem?: number | null;
    quantidade_acucar: number;
    criador: string
    turno: number;
}


export class CreateCafeController extends Prisma {

    constructor() {
        super()
    }

    async handle(req: Request<{}, {}, cafeBodyRequest>, res: Response) {

        const { dia, nome, criador, quantidade_acucar, quantidade_cafe, turno, moagem = null } = req.body

        if (moagem !== null && !Number.isInteger(moagem)) {
            throw new BadRequestError("A moagem deve ser um número inteiro ou nula.")
        }

        await this.prisma.cafe.create({
            data: {
                dia: new Date(dia),
                nome: nome,
                criador, 
                quantidade_acucar, 
                quantidade_cafe,
                moagem,
                turno
            }
        });

        res.status(201).json({})

    }

}
