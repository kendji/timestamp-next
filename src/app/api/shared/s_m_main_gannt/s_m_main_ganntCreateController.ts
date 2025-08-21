import { s_m_main_ganntCreateRequestDto } from "./s_m_main_ganntCreateDto";
import { s_m_main_ganntCreateUseCase } from "./s_m_main_ganntCreateUseCase";
import { s_m_main_ganntRepository } from "./s_m_main_ganntRepository";

const repository = new s_m_main_ganntRepository();
const usecase = new s_m_main_ganntCreateUseCase(repository);

export async function s_m_main_ganntCreateCOntroller(req: s_m_main_ganntCreateRequestDto) {
    return await usecase.execute(req);
}