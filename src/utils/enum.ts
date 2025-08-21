import { TSelectOption } from '@/types';

export type VMessageType = {
  [key: string]: string;
};

export const VMessage: VMessageType = {
  requiredField: '選択してください',
  emailInvalid: 'メールアドレスが無効です',
  passwordShort: 'パスワードは6文字以上である必要があります',
};

export enum EStatusHandle {
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export enum EModalType {
  SAVE = 'SAVE',
  DELETE = 'DELETE',
}

export enum EEquipmentStatus {
  STOPPED = '停止中',
  IN_OPERATION = '稼働中',
  UNDER_INSPECTION = '点検中',
  OUT_OF_ORDER = '故障中',
}

export enum EDeviceStatus {
  o = 1,
  s = 2,
  e = 3,
  i = 4,
}

export const EquipmentStatusOptions: TSelectOption[] = [
  { label: EEquipmentStatus.IN_OPERATION, value: EDeviceStatus.o },
  { label: EEquipmentStatus.STOPPED, value: EDeviceStatus.s },
  { label: EEquipmentStatus.OUT_OF_ORDER, value: EDeviceStatus.e },
  { label: EEquipmentStatus.UNDER_INSPECTION, value: EDeviceStatus.i },
];

export enum ESubprocessMainSub {
  PRE_PROCESSING = '前処理',
  MAIN_PROCESSING = 'メイン処理',
  POST_PROCESSING = '後処理',
}

export const SubprocessMainSubOptions: TSelectOption[] = [
  { label: ESubprocessMainSub.PRE_PROCESSING, value: 'b' },
  { label: ESubprocessMainSub.MAIN_PROCESSING, value: 'm' },
  { label: ESubprocessMainSub.POST_PROCESSING, value: 'a' },
];
