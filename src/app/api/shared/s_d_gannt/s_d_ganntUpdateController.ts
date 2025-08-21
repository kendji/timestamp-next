import { s_d_ganntRepository } from "./s_d_ganntRepository";
import { s_d_ganntUpdateRequestDto } from "./s_d_ganntUpdateDto";
import { gannt_idUpdateUseCase } from "./s_d_ganntUpdateUseCase";

const repository = new s_d_ganntRepository();
const usecase = new gannt_idUpdateUseCase(repository);

export async function s_d_gannttUpdateController(req: s_d_ganntUpdateRequestDto) {
    return await usecase.execute(req);
}