import { s_d_achievements_ganntDeleteRequestDto } from "./s_d_achievements_ganntDeleteDto";
import { s_d_achievements_ganntDeleteUseCase } from "./s_d_achievements_ganntDeleteUseCase";
import { s_d_achievements_ganntRepository } from "./s_d_achievements_ganntRepository";

const repository = new s_d_achievements_ganntRepository();
const usecase = new s_d_achievements_ganntDeleteUseCase(repository);

export async function s_d_achievements_gannttDeleteController(req: s_d_achievements_ganntDeleteRequestDto) {
    return await usecase.execute(req);
}