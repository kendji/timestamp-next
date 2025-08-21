import React, { useEffect, useState } from "react";
import { FormControl, Select, MenuItem } from "@mui/material";

type Option = {
  value: string | number;
  label: string;
};

type DropdownProps = {
  sx: React.CSSProperties;
  options: Option[];
  value?: string | number;
  onChange?: (value: string) => void;
  isEditing: boolean;
};

const Dropdown = (props: DropdownProps) => {
  const [value, setValue] = useState<string | number>("");

  useEffect(() => {
    setValue(props.value ?? "");
  }, [props.value]);

  // eslint-disable-next-line
  const handleChange = (event: any) => {
    const newValue = event.target.value as string;
    setValue(newValue);
    props.onChange?.(newValue);
  };

  return (
    <FormControl>
      <Select sx={props.sx} value={value} onChange={handleChange}>
        {props.options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default React.memo(Dropdown);
