import ApiClientSide from '@/libs/apiClientSide';
import { Endpoint } from '@/utils/endPoint';

export type TMixedGroupName = {
  konsai_group_name: string;
  konsai_group_id: string;
};

export type TProductName = {
  seihin_name: string;
  seihin_id: number;
  seihin_code: string;
};

export type TProcessName = { koutei_name: string; koutei_id: number; koutei_code: string };

export type SubprocessName = {
  syo_koutei_name: string;
  syo_koutei_id: number;
  syo_koutei_code: string;
};

export const getAllMixedGroupNames = async () => {
  try {
    const response = await ApiClientSide.Get(Endpoint.MixedGroupNames);

    return (response?.data || []) as Array<TMixedGroupName>;
  } catch (error) {
    return [];
  }
};

export const getAllProductNames = async () => {
  try {
    const response = await ApiClientSide.Get(Endpoint.ProductNames);

    return (response?.data || []) as Array<TProductName>;
  } catch (error) {
    return [];
  }
};

export const getAllProcessNames = async () => {
  try {
    const response = await ApiClientSide.Get(Endpoint.ProcessNames);

    return (response?.data || []) as Array<TProcessName>;
  } catch (error) {
    return [];
  }
};

export const getAllSubprocessNames = async () => {
  try {
    const response = await ApiClientSide.Get(Endpoint.SubprocessNames);

    return (response?.data || []) as Array<SubprocessName>;
  } catch (error) {
    return [];
  }
};
