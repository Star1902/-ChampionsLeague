import * as HttpResponse from "../utils/http-helper";
import * as repository from "../repositories/factions-repository";

// =========================
// THE LAST OF US SERVICE
// =========================

export const getFactionService = async () => {
  const data = await repository.findAllFactions();

  const response = HttpResponse.ok(data);

  return response;
};