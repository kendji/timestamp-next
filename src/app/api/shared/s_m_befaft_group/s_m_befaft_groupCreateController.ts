import { s_m_befaft_groupCreateRequestDto } from "./s_m_befaft_groupCreateDto";
import { s_m_befaft_groupCreateUseCase } from "./s_m_befaft_groupCreateUseCase";
import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";

const repository = new s_m_befaft_groupRepository();
const usecase = new s_m_befaft_groupCreateUseCase(repository);

export async function s_m_befaft_groupCreateCOntroller(req: s_m_befaft_groupCreateRequestDto) {
    return await usecase.execute(req);
}