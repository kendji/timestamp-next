import { s_d_ganntCreateRequestDto } from "./s_d_ganntCreateDto";
import { gannt_idCreateUseCase } from "./s_d_ganntCreateUseCase";
import { s_d_ganntRepository } from "./s_d_ganntRepository";

const repository = new s_d_ganntRepository();
const usecase = new gannt_idCreateUseCase(repository);

export async function s_d_gannttCreateController(req: s_d_ganntCreateRequestDto) {
    return await usecase.execute(req);
}