import { s_d_kouteihyoCreateRequestDto } from "./s_d_kouteihyoCreateDto";
import { s_d_kouteihyoCreateUseCase } from "./s_d_kouteihyoCreateUseCase";
import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";

const repository = new s_d_kouteihyoRepository();
const usecase = new s_d_kouteihyoCreateUseCase(repository);

export async function s_d_kouteihyoCreateController(req: s_d_kouteihyoCreateRequestDto) {
    return await usecase.execute(req);
}