import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_d_achievements_ganntRepository } from "./s_d_achievements_ganntRepository";
import { s_d_achievements_ganntFindByIdUseCase } from "./s_d_achievements_ganntFindByIdUseCase";

const repository = new s_d_achievements_ganntRepository();
const usecase = new s_d_achievements_ganntFindByIdUseCase(repository);

export async function s_d_achievements_ganntfindByIdController(req: NextRequest) {
    return await handleGetRequest(req, usecase);
}
