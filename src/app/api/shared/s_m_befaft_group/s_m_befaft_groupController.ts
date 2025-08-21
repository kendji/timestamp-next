import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_befaft_groupRepository } from "./s_m_befaft_groupRepository";
import { s_m_befaft_groupFindByIdUseCase } from "./s_m_befaft_groupFindByIdUseCase";

const repository = new s_m_befaft_groupRepository();
const usecase = new s_m_befaft_groupFindByIdUseCase(repository);

export async function s_m_befaft_groupfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
