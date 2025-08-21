import { s_m_productionDeleteRequestDto } from "./s_m_productionDeleteDto";
import { s_m_productionDeleteUseCase } from "./s_m_productionDeleteUseCase";
import { s_m_productionRepository } from "./s_m_productionRepository";

const repository = new s_m_productionRepository();
const usecase = new s_m_productionDeleteUseCase(repository);

export async function s_m_productiontDeleteController(req: s_m_productionDeleteRequestDto) {
    return await usecase.execute(req);
}