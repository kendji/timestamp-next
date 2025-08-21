import { s_m_productionCreateRequestDto } from "./s_m_productionCreateDto";
import { s_m_productionCreateUseCase } from "./s_m_productionCreateUseCase";
import { s_m_productionRepository } from "./s_m_productionRepository";

const repository = new s_m_productionRepository();
const usecase = new s_m_productionCreateUseCase(repository);

export async function s_m_productionCreateController(req: s_m_productionCreateRequestDto) {
    return await usecase.execute(req);
}
