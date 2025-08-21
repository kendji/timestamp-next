import { FormInstance } from 'antd';

import { DataDepartmentMaster, DepartmentsFieldName } from '@/app/(group-layout)/department-master/page';
import { DataProcessNameMaster } from '@/app/(group-layout)/process-name-master/page';
import { DataProductNameMaster } from '@/app/(group-layout)/product-name-master/page';
import { DataTaskGroupMaster } from '@/app/(group-layout)/task-group-master/page';
import { DataTaskNameMaster } from '@/app/(group-layout)/task-name-master/page';
import ApiClientSide from '@/libs/apiClientSide';

interface QueryParams {
  [key: string]: any;
}

interface Params {
  url: string;
  query: QueryParams;
}

type DataChangeHasCodeDB =
  | DataProcessNameMaster
  | DataProductNameMaster
  | DataTaskNameMaster
  | DataDepartmentMaster
  | DepartmentsFieldName
  | DataTaskGroupMaster;

export const concatenateParams = ({ url, query }: Params) => {
  const filteredQuery: QueryParams = Object.entries(query).reduce((acc, [key, value]) => {
    if (value !== null && value !== undefined) {
      if (Array.isArray(value)) {
        value.forEach((item, index) => {
          acc[`${key}[${index}]`] = item;
        });
      } else {
        acc[key as keyof QueryParams] = value;
      }
    }
    return acc;
  }, {} as QueryParams);

  const queryString = new URLSearchParams(filteredQuery).toString();

  return `${url}?${queryString}`;
};

export const typeNumber = (value: number | string) => {
  return typeof value === 'number';
};

export const getByteLength = (value: string): number => {
  const byteLength = Array.from(value).reduce((acc, char) => {
    const code = char.codePointAt(0)!;
    const isFullWidth =
      (code >= 0xff01 && code <= 0xff5e) || (code >= 0xffe0 && code <= 0xffee) || (code >= 0x3040 && code <= 0x309f);
    return acc + (isFullWidth ? 2 : 1);
  }, 0);

  return byteLength;
};

export const typeString = (value: number | string) => {
  return typeof value === 'string';
};

export const sortOrder = <T>(
  order: (string | number)[],
  data:
    | DataProductNameMaster[]
    | DataProcessNameMaster[]
    | DataTaskNameMaster[]
    | DataDepartmentMaster[]
    | DataTaskGroupMaster[],
  key: keyof T,
) => {
  const orderMap = new Map<string | number, number>(order.map((id, index) => [id, index]));

  const sortedData = data.sort((a, b) => {
    const aValue = a[key as keyof typeof a];
    const bValue = b[key as keyof typeof b];
    return (
      (orderMap.get(aValue as string | number) ?? Infinity) - (orderMap.get(bValue as string | number) ?? Infinity)
    );
  });

  return sortedData;
};

export const checkHasCodesLocal = async (
  dataChanges: DataChangeHasCodeDB[],
  form: FormInstance<any>,
  fieldPrefix: string,
) => {
  const duplicatedItems = dataChanges.filter(
    (item, _, arr) => arr.filter((i) => i[fieldPrefix] === item[fieldPrefix]).length > 1,
  );

  if (duplicatedItems[0]) {
    const fieldErrors = [] as { name: string[]; errors: string[] }[];
    for (const element of duplicatedItems) {
      const name = element.fieldNameCode as string[];
      fieldErrors.push({
        name,
        errors: ['＊すでに使用されているコードです'],
      });
    }

    form.setFields(fieldErrors);
  }

  return duplicatedItems[0];
};

export const checkHasCodesDB = async (
  dataChanges: DataChangeHasCodeDB[],
  endpoint: string,
  form: FormInstance<any>,
  fieldPrefix: string,
  fieldId: string,
) => {
  const isDuplicateLocal = await checkHasCodesLocal(dataChanges, form, fieldPrefix);

  if (isDuplicateLocal) return true;

  const payload = dataChanges.map((i) => i[fieldPrefix]);
  const response = await ApiClientSide.Post(endpoint, payload);

  const dataErrorHasCodes = dataChanges.filter((i) =>
    response.data.some((e: DataProcessNameMaster) => i[fieldPrefix] === e[fieldPrefix] && i[fieldId] !== e[fieldId]),
  );

  if (dataErrorHasCodes[0]) {
    const fieldErrors = [] as { name: (string | number)[]; errors: string[] }[];
    for (const element of dataErrorHasCodes) {
      const name = element.fieldNameCode as string[];
      fieldErrors.push({
        name,
        errors: ['＊すでに使用されているコードです'],
      });
    }

    form.setFields(fieldErrors);
  }

  return dataErrorHasCodes[0];
};
