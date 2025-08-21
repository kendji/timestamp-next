import React from 'react';

import ProductDetailSettings from '@/components/organisms/ProductDetailSettings';

export interface DataProductDetailSettings {
  key: string;
  field1: string[];
  field2: string[];
  field3: string[];
  field4: string[];
  field5: string[];
  field6: number[];
}

const Page = () => {
  const data: DataProductDetailSettings[] = Array.from({ length: 2 }, (_, index) => ({
    key: `${index + 1}`,
    field1: ['製品A（A-000000001）'],
    field2: ['製品A（A-000000001）', '製品A（A-000000001）'],
    field3: ['製品A（A-000000001）', '製品A（A-000000001）'],
    field4: ['2024/12/12 08:30', '2024/02/12 19:30'],
    field5: ['2024/12/12 08:30', '2024/02/12 19:30'],
    field6: [1, 2, 3, 4, 5, 6],
  }));

  return <ProductDetailSettings dataSource={data} />;
};

export default Page;
