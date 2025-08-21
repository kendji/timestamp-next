import { s_m_main_ganntDeleteRequestDto } from "./s_m_main_ganntDeleteDto";
import { s_m_main_ganntDeleteUseCase } from "./s_m_main_ganntDeleteUseCase";
import { s_m_main_ganntRepository } from "./s_m_main_ganntRepository";

const repository = new s_m_main_ganntRepository();
const usecase = new s_m_main_ganntDeleteUseCase(repository);

export async function s_m_main_gannttDeleteController(req: s_m_main_ganntDeleteRequestDto) {
    return await usecase.execute(req);
}