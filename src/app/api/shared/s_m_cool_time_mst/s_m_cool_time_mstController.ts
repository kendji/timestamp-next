import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_cool_time_mstRepository } from "./s_m_cool_time_mstRepository";
import { s_m_cool_time_mstFindByIdUseCase } from "./s_m_cool_time_mstFindByIdUseCase";

const repository = new s_m_cool_time_mstRepository();
const usecase = new s_m_cool_time_mstFindByIdUseCase(repository);

export async function s_m_cool_time_mstfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
