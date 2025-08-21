import { s_m_befaft_group_syosaiCreateRequestDto } from "./s_m_befaft_group_syosaiCreateDto";
import { s_m_befaft_group_syosaiCreateUseCase } from "./s_m_befaft_group_syosaiCreateUseCase";
import { s_m_befaft_group_syosaiRepository } from "./s_m_befaft_group_syosaiRepository";

const repository = new s_m_befaft_group_syosaiRepository();
const usecase = new s_m_befaft_group_syosaiCreateUseCase(repository);

export async function s_m_befaft_group_syosaiCreateCOntroller(req: s_m_befaft_group_syosaiCreateRequestDto) {
    return await usecase.execute(req);
}