import { s_m_konsai_groupDeleteRequestDto } from "./s_m_konsai_groupDeleteDto";
import { s_m_konsai_groupDeleteUseCase } from "./s_m_konsai_groupDeleteUseCase";
import { s_m_konsai_groupRepository } from "./s_m_konsai_groupRepository";

const repository = new s_m_konsai_groupRepository();
const usecase = new s_m_konsai_groupDeleteUseCase(repository);

export async function s_m_konsai_grouptDeleteController(req: s_m_konsai_groupDeleteRequestDto) {
    return await usecase.execute(req);
}