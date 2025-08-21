import { s_d_kouteihyoDeleteRequestDto } from "./s_d_kouteihyoDeleteDto";
import { s_d_kouteihyoDeleteUseCase } from "./s_d_kouteihyoDeleteUseCase";
import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";

const repository = new s_d_kouteihyoRepository();
const usecase = new s_d_kouteihyoDeleteUseCase(repository);

export async function s_d_kouteihyotDeleteController(req: s_d_kouteihyoDeleteRequestDto) {
    return await usecase.execute(req);
}