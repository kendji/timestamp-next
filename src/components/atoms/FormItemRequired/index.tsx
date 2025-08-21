'use client';

import React from 'react';

import { Form } from 'antd';
import { Rule } from 'antd/es/form';
import clsx from 'clsx';

interface FormItemRequiredProps {
  label: string;
  name: (string | number)[];
  rules: Rule[] | undefined;
  children: React.ReactNode;
  layout?: string;
  className?: string;
  initialValue?: string;
}

export const FormItemRequired: React.FC<FormItemRequiredProps> = ({
  label,
  name,
  rules,
  layout = 'vertical',
  children,
  className,
  initialValue = '',
}) => {
  const layoutClass = clsx(className, {
    'flex flex-col justify-center gap-[10px]': layout === 'vertical',
    'flex items-center gap-2': layout === 'horizontal',
  });
  return (
    <div className={layoutClass}>
      <div className="flex items-center gap-1">
        <p className="text-left text-base font-bold">{label}</p>
        <p className="text-dark-red text-base font-bold">＊</p>
      </div>

      <Form.Item name={name} rules={rules} initialValue={initialValue} className="!mb-0">
        {children}
      </Form.Item>
    </div>
  );
};
