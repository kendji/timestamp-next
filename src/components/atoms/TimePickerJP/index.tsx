import React from 'react';

import { TimePicker, ConfigProvider } from 'antd';
import type { TimePickerProps } from 'antd';
import jaJP from 'antd/es/locale/ja_JP';
import 'dayjs/locale/ja';
import dayjs from 'dayjs';
import { format } from 'path';
dayjs.locale('ja');

const TimePickerJP: React.FC<TimePickerProps> = (
  props
) => {
  return (
    <ConfigProvider locale={jaJP}>
      <TimePicker
        {...props}
        format={(value) => {
          if (value) {
            return value.format('HH:mm');
          }
          return '';
        }}
        allowClear
        minuteStep={5}
      />
    </ConfigProvider>
  );
};

export default TimePickerJP;
