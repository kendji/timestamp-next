import { s_d_achievements_ganntCreateRequestDto } from "./s_d_achievements_ganntCreateDto";
import { s_d_achievements_ganntCreateUseCase } from "./s_d_achievements_ganntCreateUseCase";
import { s_d_achievements_ganntRepository } from "./s_d_achievements_ganntRepository";

const repository = new s_d_achievements_ganntRepository();
const usecase = new s_d_achievements_ganntCreateUseCase(repository);

export async function s_d_achievements_ganntCreateCOntroller(req: s_d_achievements_ganntCreateRequestDto) {
    return await usecase.execute(req);
}