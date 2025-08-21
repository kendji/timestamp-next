import { Select } from 'antd';
import type { SelectProps } from 'antd';

type ExtendedSelectProps = SelectProps & {
  colorOptions: { color_code: string; color_id: number }[];
  valueType?: string;
};

const SelectColor: React.FC<ExtendedSelectProps> = (props) => {
  const { colorOptions, valueType, ...propsCut } = props;

  const labelColor = (title: string, color: string) => {
    return (
      <div className="w-full">
        <div className="flex items-center justify-between w-full">
          <div>{title}</div>
          <div className={`h-6 w-6 rounded`} style={{ backgroundColor: color }}></div>
        </div>
      </div>
    );
  };

  const colorOptionsInit = [
    {
      value: '00BFFF',
      label: '青',
    },
    {
      value: '34A853',
      label: '緑',
    },
    {
      value: 'FF69B4',
      label: 'ピンク',
    },
    {
      value: 'FF9E53',
      label: 'オレンジ',
    },
    {
      value: 'A0A0FF',
      label: '薄紫',
    },
    {
      value: 'E4C441',
      label: 'ベージュ',
    },
    {
      value: 'F4511E',
      label: 'みかん',
    },
    {
      value: 'B9C42F',
      label: '黄緑',
    },
    {
      value: '8E24AA',
      label: '紫',
    },
  ];

  const allColors = colorOptions.map((e) => e.color_code);
  const options = colorOptionsInit
    .filter((e) => allColors.includes(e.value))
    .map((option) => {
      const id = colorOptions.find((e) => e.color_code === option.value)?.color_id || 0;
      return {
        value: option.value,
        label: option.label,
        id,
      };
    });
  const colorOptionsConvert = options.map((e) => ({
    value: valueType === 'string' ? e.value : e.id,
    label: labelColor(e.label, `#${e.value}`),
  }));

  return (
    <Select
      {...propsCut}
      options={colorOptionsConvert}
      // eslint-disable-next-line @next/next/no-img-element
      suffixIcon={<img src="/images/icon-select.svg" alt="" />}
      allowClear
    />
  );
};

export default SelectColor;
