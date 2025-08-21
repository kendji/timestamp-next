import { s_d_ganntDeleteRequestDto } from "./s_d_ganntDeleteDto";
import { gannt_idDeleteUseCase } from "./s_d_ganntDeleteUseCase";
import { s_d_ganntRepository } from "./s_d_ganntRepository";

const repository = new s_d_ganntRepository();
const usecase = new gannt_idDeleteUseCase(repository);

export async function s_d_gannttDeleteController(req: s_d_ganntDeleteRequestDto) {
    return await usecase.execute(req);
}