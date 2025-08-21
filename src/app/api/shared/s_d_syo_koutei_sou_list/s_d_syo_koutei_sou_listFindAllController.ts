import { s_d_syo_koutei_sou_listFindAllUseCase } from "./s_d_syo_koutei_sou_listFindAllUseCase";
import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";

const repository = new s_d_syo_koutei_sou_listRepository();
const usecase = new s_d_syo_koutei_sou_listFindAllUseCase(repository);

export async function s_d_syo_koutei_sou_listFindAllController(includeDeleted: boolean = false) {
    return await usecase.execute(includeDeleted);
}