import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";
import { s_d_kouteihyoUpdateRequestDto } from "./s_d_kouteihyoUpdateDto";
import { s_d_kouteihyoUpdateUseCase } from "./s_d_kouteihyoUpdateUseCase";

const repository = new s_d_kouteihyoRepository();
const usecase = new s_d_kouteihyoUpdateUseCase(repository);

export async function s_d_kouteihyoUpdateController(req: s_d_kouteihyoUpdateRequestDto) {
    return await usecase.execute(req);
}