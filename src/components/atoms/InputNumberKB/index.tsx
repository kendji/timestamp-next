import { InputNumber } from 'antd';
import type { InputNumberProps } from 'antd';
import { ChevronUp, ChevronDown } from "lucide-react";
import clsx from 'clsx';
import React, { useState } from 'react';

// ValueTypeの型を明示的に定義
type ValueType = string | number;

interface InputNumberKBProps extends InputNumberProps<ValueType> {
    label?: string;
}

const InputNumberKB: React.FC<InputNumberKBProps> = ({ label, className, defaultValue = 0, ...props }) => {
    // ValueType型で状態を管理
    const [value, setValue] = useState<ValueType | null>(
        defaultValue !== undefined ? defaultValue : null
    );

    const classInputNumber = clsx('custom-input-number', className);

    const handleIncrease = () => {
        if (value !== null) {
            const currentValue = typeof value === 'string' ? parseFloat(value) : value;
            const step = typeof props.step === 'string' ? parseFloat(props.step) : (props.step || 1);
            const newValue = currentValue + step;

            const max = props.max !== undefined ?
                (typeof props.max === 'string' ? parseFloat(props.max) : props.max) :
                undefined;

            if (max === undefined || newValue <= max) {
                setValue(newValue);
                props.onChange?.(newValue);
            }
        } else {
            // 値がnullの場合は最小値または0から開始
            const min = props.min !== undefined ?
                (typeof props.min === 'string' ? parseFloat(props.min) : props.min) :
                0;
            setValue(min);
            props.onChange?.(min);
        }
    };

    const handleDecrease = () => {
        if (value !== null) {
            const currentValue = typeof value === 'string' ? parseFloat(value) : value;
            const step = typeof props.step === 'string' ? parseFloat(props.step) : (props.step || 1);
            const newValue = currentValue - step;

            const min = props.min !== undefined ?
                (typeof props.min === 'string' ? parseFloat(props.min) : props.min) :
                undefined;

            if (min === undefined || newValue >= min) {
                setValue(newValue);
                props.onChange?.(newValue);
            }
        }
    };

    const handleChange = (newValue: ValueType | null) => {
        setValue(newValue);
        props.onChange?.(newValue);
    };

    return (
        <div className="relative inline-block">
            {label && (
                <div className="absolute top-2 left-2 text-base font-bold z-10">
                    {label}
                </div>
            )}
            <InputNumber
                {...props}
                value={value}
                onChange={handleChange}
                className={classInputNumber}
                controls={false} // 標準のコントロールを非表示
                style={{
                    width: '100%',
                    paddingRight: '25px', // アイコン用のスペース
                    ...(label && { paddingLeft: `${label.length * 10 + 15}px` }), // ラベル用の余白
                    ...props.style
                }}
            />
            <div className="absolute right-2 top-0 h-full flex flex-col justify-center">
                <ChevronUp
                    className="w-4 h-4 cursor-pointer hover:text-blue-500"
                    onClick={handleIncrease}
                />
                <ChevronDown
                    className="w-4 h-4 cursor-pointer hover:text-blue-500"
                    onClick={handleDecrease}
                />
            </div>
        </div>
    );
};

export default InputNumberKB;