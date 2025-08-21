import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_dya_mstRepository } from "./s_m_kado_dya_mstRepository";
import { s_m_kado_dya_msttFindByIdUseCase } from "./s_m_kado_dya_mstFindByIdUseCase";

const repository = new s_m_dya_mstRepository();
const usecase = new s_m_kado_dya_msttFindByIdUseCase(repository);

export async function s_m_kado_dya_mstfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
