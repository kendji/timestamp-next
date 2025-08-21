import { s_m_productionFindAllUseCase } from "./s_m_productionFindALlUseCase";
import { s_m_productionRepository } from "./s_m_productionRepository";

const repository = new s_m_productionRepository();
const usecase = new s_m_productionFindAllUseCase(repository);

export async function s_m_productionFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}