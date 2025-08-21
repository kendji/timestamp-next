import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_d_kouteihyoRepository } from "./s_d_kouteihyoRepository";
import { s_d_kouteihyoFindByIdUseCase } from "./s_d_kouteihyoFindByIdUseCase";

const repository = new s_d_kouteihyoRepository();
const usecase = new s_d_kouteihyoFindByIdUseCase(repository);

export async function s_d_kouteihyofindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
