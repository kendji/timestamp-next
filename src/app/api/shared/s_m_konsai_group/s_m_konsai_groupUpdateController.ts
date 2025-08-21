import { s_m_konsai_groupRepository } from "./s_m_konsai_groupRepository";
import { s_m_konsai_groupUpdateRequestDto } from "./s_m_konsai_groupUpdateDto";
import { s_m_konsai_groupUpdateUseCase } from "./s_m_konsai_groupUpdateUseCase";

const repository = new s_m_konsai_groupRepository();
const usecase = new s_m_konsai_groupUpdateUseCase(repository);

export async function s_m_konsai_groupUpdateController(req: s_m_konsai_groupUpdateRequestDto) {
    return await usecase.execute(req);
}