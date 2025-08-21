import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { Repository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_m_befaft_group_syosaiRepository } from "./s_m_befaft_group_syosaiRepository";
import { s_m_befaft_group_syosaiFindByIdUseCase } from "./s_m_befaft_group_syosaiFindByIdUseCase";

const repository = new s_m_befaft_group_syosaiRepository();
const usecase = new s_m_befaft_group_syosaiFindByIdUseCase(repository);

export async function s_m_befaft_group_syosaifindByIdController(req: NextRequest) {
    // return await handleGetRequest(req, usecase);
}
