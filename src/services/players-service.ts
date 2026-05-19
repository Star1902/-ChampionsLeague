import { SurvivorModel } from "../models/survivor-model";
import { InventoryModel } from "../models/inventory-model";

import * as SurvivorRepository from "../repositories/survivors-repository";
import * as HttpResponse from "../utils/http-helper";

// =========================
// THE LAST OF US SERVICES
// =========================

export const getSurvivorService = async () => {
  const data = await SurvivorRepository.findAllSurvivors();

  let response = null;

  if (data) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }

  return response;
};

export const getSurvivorByIdService = async (id: number) => {
  // busca sobrevivente no repositório
  const data = await SurvivorRepository.findSurvivorById(id);

  let response = null;

  if (data) {
    response = await HttpResponse.ok(data);
  } else {
    response = await HttpResponse.noContent();
  }

  return response;
};

export const createSurvivorService = async (
  survivor: SurvivorModel
) => {
  let response = null;

  // verifica se o objeto não está vazio
  if (Object.keys(survivor).length !== 0) {
    await SurvivorRepository.insertSurvivor(survivor);

    response = await HttpResponse.created();
  } else {
    response = await HttpResponse.badRequest();
  }

  return response;
};

export const deleteSurvivorService = async (id: number) => {
  let response = null;

  const isDeleted =
    await SurvivorRepository.deleteOneSurvivor(id);

  if (isDeleted) {
    response = await HttpResponse.ok({
      message: "Survivor removed",
    });
  } else {
    response = await HttpResponse.badRequest();
  }

  return response;
};

export const updateSurvivorService = async (
  id: number,
  inventory: InventoryModel
) => {
  const data =
    await SurvivorRepository.findAndModifySurvivor(
      id,
      inventory
    );

  let response = null;

  if (Object.keys(data).length === 0) {
    response = await HttpResponse.badRequest();
  } else {
    response = await HttpResponse.ok(data);
  }

  return response;
};