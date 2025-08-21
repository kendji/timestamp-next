export const selectLabelRender = (props: any) => {
  const { label } = props;
  const labelCut = label?.split(': ')?.[1]?.trim() || '';
  return <span>{labelCut}</span>;
};
