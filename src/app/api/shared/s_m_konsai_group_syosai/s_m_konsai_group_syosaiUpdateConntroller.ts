import { s_m_konsai_group_syosaiRepository } from "./s_m_konsai_group_syosaiRepository";
import { s_m_konsai_group_syosaiUpdateRequestDto } from "./s_m_konsai_group_syosaiUpdateDto";
import { s_m_konsai_group_syosaiUpdateUseCase } from "./s_m_konsai_group_syosaiUpdateUseCase";

const repository = new s_m_konsai_group_syosaiRepository();
const usecase = new s_m_konsai_group_syosaiUpdateUseCase(repository);

export async function s_m_konsai_group_syosaiUpdateController(req: s_m_konsai_group_syosaiUpdateRequestDto) {
    return await usecase.execute(req);
}