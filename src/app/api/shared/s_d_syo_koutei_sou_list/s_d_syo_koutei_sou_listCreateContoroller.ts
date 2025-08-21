import { s_d_syo_koutei_sou_listCreateRequestDto } from "./s_d_syo_koutei_sou_listCreateDto";
import { s_d_syo_koutei_sou_listCreateUseCase } from "./s_d_syo_koutei_sou_listCreateUseCase";
import { s_d_syo_koutei_sou_listRepository } from "./s_d_syo_koutei_sou_listRepository";

const repository = new s_d_syo_koutei_sou_listRepository();
const usecase = new s_d_syo_koutei_sou_listCreateUseCase(repository);

export async function s_d_syo_koutei_sou_listCreateCOntroller(req: s_d_syo_koutei_sou_listCreateRequestDto) {
    return await usecase.execute(req);
}