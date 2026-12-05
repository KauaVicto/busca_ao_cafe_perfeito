import { Prisma } from "@core/repository/Prisma";
import { BadRequestError } from "@helpers/errors";
import { Request, Response } from "express";


interface cafeBodyRequest {
    dia: Date;
    nome: string;
    quantidade_cafe: number;
    quantidade_agua?: number;
    moagem?: number | null;
    receita?: string | null;
    quantidade_acucar: number;
    criador: string
    turno: number;
}


export class CreateCafeController extends Prisma {

    constructor() {
        super()
    }

    async handle(req: Request<{}, {}, cafeBodyRequest>, res: Response) {

        const { dia, nome, criador, quantidade_acucar, quantidade_cafe, quantidade_agua = 0, turno, moagem = null, receita = null } = req.body

        if (!Number.isFinite(quantidade_agua)) {
            throw new BadRequestError("A quantidade de água deve ser um número.")
        }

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
                quantidade_agua,
                moagem,
                receita,
                turno
            }
        });

        res.status(201).json({})

    }

}
