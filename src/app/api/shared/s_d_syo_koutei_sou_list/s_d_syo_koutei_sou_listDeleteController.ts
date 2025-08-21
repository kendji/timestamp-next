import { s_d_syo_koutei_sou_listDeleteRequestDto } from "./s_d_syo_koutei_sou_listDeleteDto";
import { s_d_syo_koutei_sou_listDeleteUseCase } from "./s_d_syo_koutei_sou_listDeleteUseCase";
import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";

const repository = new s_d_syo_koutei_sou_listRepository();
const usecase = new s_d_syo_koutei_sou_listDeleteUseCase(repository);

export async function s_d_syo_koutei_sou_listtDeleteController(req: s_d_syo_koutei_sou_listDeleteRequestDto) {
    return await usecase.execute(req);
}