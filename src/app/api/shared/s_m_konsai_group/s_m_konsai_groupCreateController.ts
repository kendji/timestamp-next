import { s_m_konsai_groupCreateRequestDto } from "./s_m_konsai_groupCreateDto";
import { s_m_konsai_groupCreateUseCase } from "./s_m_konsai_groupCreateUseCase";
import { s_m_konsai_groupRepository } from "./s_m_konsai_groupRepository";

const repository = new s_m_konsai_groupRepository();
const usecase = new s_m_konsai_groupCreateUseCase(repository);

export async function s_m_konsai_groupCreateCOntroller(req: s_m_konsai_groupCreateRequestDto) {
    return await usecase.execute(req);
}