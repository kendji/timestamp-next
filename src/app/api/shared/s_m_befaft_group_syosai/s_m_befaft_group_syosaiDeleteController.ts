import { s_m_befaft_group_syosaiDeleteRequestDto } from "./s_m_befaft_group_syosaiDeleteDto";
import { s_m_befaft_group_syosaiDeleteUseCase } from "./s_m_befaft_group_syosaiDeleteUseCase";
import { s_m_befaft_group_syosaiRepository } from "./s_m_befaft_group_syosaiRepository";

const repository = new s_m_befaft_group_syosaiRepository();
const usecase = new s_m_befaft_group_syosaiDeleteUseCase(repository);

export async function s_m_befaft_group_syosaitDeleteController(req: s_m_befaft_group_syosaiDeleteRequestDto) {
    return await usecase.execute(req);
}