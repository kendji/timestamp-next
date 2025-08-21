import React from 'react';

import { DatePicker, ConfigProvider } from 'antd';
import type { DatePickerProps } from 'antd';
import jaJP from 'antd/es/locale/ja_JP';
import 'dayjs/locale/ja';
import dayjs from 'dayjs';
dayjs.locale('ja');

const JapaneseDatePicker: React.FC<DatePickerProps> = (props) => {
  return (
    <ConfigProvider locale={jaJP}>
      <DatePicker {...props} />
    </ConfigProvider>
  );
};

export default JapaneseDatePicker;
