import { NextRequest, NextResponse } from "next/server";
// import { s_m_koutei_setFindByIdUseCase } from "./s_m_koutei_setFindByIdUseCase";
// import { s_m_koutei_setKouteiSetIdRepository } from "./s_m_koutei_setRepository";
import { handleGetRequest } from "../common/FindByIdHandler";
import { s_d_ganntRepository } from "./s_d_ganntRepository";
import { gannt_idFindByIdUseCase } from "./s_d_ganntFindByIdUseCase";

// const repository = new s_m_koutei_setKouteiSetIdRepository();
// const usecase = new s_m_koutei_setFindByIdUseCase(repository);
const repository = new s_d_ganntRepository();
const usecase = new gannt_idFindByIdUseCase(repository);

export async function gannt_idFindfindByIdController(req: NextRequest) {
    // return await handleGetRequest(req, usecase);
    return await handleGetRequest(req, usecase);
}
