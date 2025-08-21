import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_role_settingRepository } from "./s_m_role_settingRepository";
import { s_m_role_settingFindByIdUseCase } from "./s_m_role_settingFindByIdUseCase";

const repository = new s_m_role_settingRepository();
const usecase = new s_m_role_settingFindByIdUseCase(repository);

export async function s_m_role_settingfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
