import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";
import { s_m_befaft_groupUpdateRequestDto } from "./s_m_befaft_groupUpdateDto";
import { s_m_befaft_groupUpdateUseCase } from "./s_m_befaft_groupUpdateUseCase";

const repository = new s_m_befaft_groupRepository();
const usecase = new s_m_befaft_groupUpdateUseCase(repository);

export async function s_m_befaft_groupUpdateController(req: s_m_befaft_groupUpdateRequestDto) {
    return await usecase.execute(req);
}