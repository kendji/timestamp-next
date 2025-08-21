import { s_d_achievements_ganntRepository } from "./s_d_achievements_ganntRepository";
import { s_d_achievements_ganntUpdateRequestDto } from "./s_d_achievements_ganntUpdateDto";
import { s_d_achievements_ganntUpdateUseCase } from "./s_d_achievements_ganntUpdateUseCase";


const repository = new s_d_achievements_ganntRepository();
const usecase = new s_d_achievements_ganntUpdateUseCase(repository);

export async function s_d_achievements_ganntUpdateController(req: s_d_achievements_ganntUpdateRequestDto) {
    return await usecase.execute(req);
}