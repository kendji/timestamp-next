import { NextRequest, NextResponse } from "next/server";

import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_kado_time_mstRepository } from "./s_m_kado_time_mstRepository";
import { s_m_kado_time_mstFindByIdUseCase } from "./s_m_kado_time_mstFindByIdUseCase";

const repository = new s_m_kado_time_mstRepository();
const usecase = new s_m_kado_time_mstFindByIdUseCase(repository);

export async function s_m_kado_time_mstfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
