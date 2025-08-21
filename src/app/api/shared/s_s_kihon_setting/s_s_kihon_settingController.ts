import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_s_kihon_settingRepository } from "./s_s_kihon_settingRepository";
import { s_s_kihon_settingFindByIdUseCase } from "./s_s_kihon_settingFindByIdUseCase";

const repository = new s_s_kihon_settingRepository();
const usecase = new s_s_kihon_settingFindByIdUseCase(repository);

export async function s_s_kihon_settingfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
