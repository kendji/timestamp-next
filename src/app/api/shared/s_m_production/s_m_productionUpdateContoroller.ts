import { s_m_productionRepository } from "./s_m_productionRepository";
import { s_m_productionUpdateRequestDto } from "./s_m_productionUpdateDto";
import { s_m_productionUpdateUseCase } from "./s_m_productionUpdateUseCase";

const repository = new s_m_productionRepository();
const usecase = new s_m_productionUpdateUseCase(repository);

export async function s_m_productionUpdateController(req: s_m_productionUpdateRequestDto) {
    return await usecase.execute(req);
}
