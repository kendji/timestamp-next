interface EndpointAPI {
  [key: string]: string;
}

export const Endpoint: EndpointAPI = {
  //Product Name Master
  Products: 'products',
  CreateProduct: 'products/create',
  HasSehinCode: 'products/is-exist',

  //Store/Department Master
  Stores: 'stores',
  Departments: 'departments',
  CreateStores: 'stores/create',
  HasTenpoCode: 'stores/is-exist',
  HasHanCode: 'departments/is-exist',
  Names: 'stores/names',
  Colors: 'colors',

  //Task Name Master
  Tasks: 'tasks',
  CreateTask: 'tasks/create',
  HasTaskCode: 'tasks/is-exist',

  // Equipment Name Master
  Equipment: 'equipments',
  CreateEquipment: 'equipments/create',
  HasSouchiCode: 'equipments/is-exist',

  // Mixed Group Master
  MixedGroups: 'mixed-groups',
  CreateMixedGroups: 'mixed-groups/create',
  HasMixedGroupName: 'mixed-groups/is-exist',

  // Master Data
  MixedGroupNames: 'mixed-groups/names',
  ProductNames: 'products/names',
  ProcessNames: 'process/names',
  SubprocessNames: 'subprocess/names',

  // Sub-process Name Master
  Subprocess: 'subprocess',
  CreateSubprocess: 'subprocess/create',
  HasSyoKoteiCode: 'subprocess/is-exist',

  // Equipment Name Master
  Process: 'process',
  CreateProcess: 'process/create',
  HasProcessCode: 'process/is-exist',
  GetHanNames: 'departments/names',

  // Task Group Name Master
  TaskGroup: 'befaft-groups',
  CreateTaskGroup: 'befaft-groups/create',
  GroupsName: 'befaft-groups/names',
  ProductsName: 'products/names',
  ProcessName: 'process/names',
  SubProcessName: 'subprocess/names',
  HasTaskGroupsName: 'befaft-groups/is-exist',

  // HasProcessCode: 'befaft-groups/is-exist',
};
