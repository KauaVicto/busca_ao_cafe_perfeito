import { Prisma } from "@core/repository/Prisma";
import { Request, Response } from "express";
import { CafeRepository } from "src/repository/cafeRepository";


interface avaliacaoBodyRequest {
    sabor: number
    amargor: number
    doce: number
    acidez?: number
    nota_geral: number
    comentario: string
    cafe_id: number
}


export class CreateAvaliacaoController extends Prisma {

    constructor() {
        super()
    }

    async handle(req: Request<{}, {}, avaliacaoBodyRequest>, res: Response) {

        const { comentario, doce, amargor, acidez, nota_geral, sabor, cafe_id } = req.body

        await this.prisma.avaliacao.create({
            data: {
                doce,
                amargor,
                acidez,
                nota_geral,
                sabor,
                cafe_id,
                comentario
            }
        });

        const cafeRepository = new CafeRepository()

        const cafe = await cafeRepository.findCafeById(cafe_id)

        res.status(201).json({cafe})

    }

}
