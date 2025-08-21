import { s_m_befaft_groupDeleteRequestDto } from "./s_m_befaft_groupDeleteDto";
import { s_m_befaft_groupDeleteUseCase } from "./s_m_befaft_groupDeleteUseCase";
import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";

const repository = new s_m_befaft_groupRepository();
const usecase = new s_m_befaft_groupDeleteUseCase(repository);

export async function s_m_befaft_grouptDeleteController(req: s_m_befaft_groupDeleteRequestDto) {
    return await usecase.execute(req);
}