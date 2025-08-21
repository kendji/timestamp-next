import { Select } from 'antd';
import type { SelectProps } from 'antd';
import clsx from 'clsx';

const SelectKB: React.FC<SelectProps> = (props) => {
  const classSelect = clsx(`text-left`, props.className);
  return (
    <Select {...props} className={classSelect} suffixIcon={<img src="/images/icon-select.svg" alt="" />} allowClear />
  );
};

export default SelectKB;
