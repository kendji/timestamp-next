import { s_m_main_ganntFindAllUseCase } from "./s_m_main_ganntFindAllUseCase";
import { s_m_main_ganntRepository } from "./s_m_main_ganntRepository";

const repository = new s_m_main_ganntRepository();
const usecase = new s_m_main_ganntFindAllUseCase(repository);

export async function s_m_main_ganntFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}