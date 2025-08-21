import React, { useCallback, useEffect, useRef, useState } from "react";
import { MIN_WIDTH, OperationMode } from "../types";
import { MenuItem, Select, TextField } from "@mui/material";

const styles = {
  content: {
    padding: "182px 16px 16px 16px",
    backgroundColor: "#fff",
    minWidth: MIN_WIDTH,
    boxSizing: "border-box" as const,
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    border: "1px solid black",
  },
  thead: {
    backgroundColor: "#8EA9DB",
  },
  thc1: { width: "8em", fontWeight: "normal", border: "1px solid black" },
  thc2: { width: "8em", fontWeight: "normal", border: "1px solid black" },
  thc3: {
    width: "8em",
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "1px 2px 1px 1px",
  },
  thc4: { width: "8em", fontWeight: "normal", border: "1px solid black" },
  thc5: { width: "8em", fontWeight: "normal", border: "1px solid black" },
  thc6: { width: "8em", fontWeight: "normal", border: "1px solid black" },
  thc7: { width: "8em", fontWeight: "normal", border: "1px solid black" },
  thc8: { fontWeight: "normal", border: "1px solid black" },
  thc9: { width: "8em", fontWeight: "normal", border: "1px solid black" },
  tbc1: {
    textAlign: "center" as const,
    fontWeight: "normal",
    border: "1px solid black",
    padding: "2px 4px",
  },
  tbc2: {
    textAlign: "right" as const,
    fontWeight: "normal",
    border: "1px solid black",
    padding: "2px 4px",
    position: "relative" as const,
  },
  tbc3: {
    textAlign: "right" as const,
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "1px 2px 1px 1px",
    padding: "2px 4px",
    position: "relative" as const,
  },
  tbc4: {
    textAlign: "right" as const,
    fontWeight: "normal",
    border: "1px solid black",
    padding: "2px 4px",
    position: "relative" as const,
  },
  tbc5: {
    textAlign: "right" as const,
    fontWeight: "normal",
    border: "1px solid black",
    padding: "2px 4px",
    position: "relative" as const,
  },
  tbc6: {
    textAlign: "right" as const,
    fontWeight: "normal",
    border: "1px solid black",
    padding: "2px 4px",
    position: "relative" as const,
  },
  tbc7: {
    textAlign: "right" as const,
    fontWeight: "normal",
    border: "1px solid black",
    padding: "2px 4px",
    position: "relative" as const,
  },
  tbc8: {
    textAlign: "left" as const,
    fontWeight: "normal",
    border: "1px solid black",
    padding: "2px 4px",
    position: "relative" as const,
  },
  tbc9: {
    textAlign: "left" as const,
    fontWeight: "normal",
    border: "1px solid black",
    padding: "2px 4px",
  },
  tbce1: {
    textAlign: "center" as const,
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 1px 1px 1px",
    backgroundColor: "#8EA9DB",
    padding: "2px 4px",
  },
  tbce2: {
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 1px 1px 1px",
    padding: "2px 4px",
  },
  tbce3: {
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 2px 1px 1px",
    padding: "2px 4px",
  },
  tbce4: {
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 1px 1px 1px",
    padding: "2px 4px",
  },
  tbce5: {
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 1px 1px 1px",
    padding: "2px 4px",
  },
  tbce6: {
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 1px 1px 1px",
    padding: "2px 4px",
  },
  tbce7: {
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 1px 1px 1px",
    padding: "2px 4px",
  },
  tbce8: {
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 1px 1px 1px",
    padding: "2px 4px",
  },
  tbce9: {
    fontWeight: "normal",
    borderStyle: "solid",
    borderColor: "black",
    borderWidth: "2px 1px 1px 1px",
    padding: "2px 4px",
  },
};

export interface ListEditorProps {
  // eslint-disable-next-line
  list: any[];
  mode: OperationMode;
  taskMaster: { id: string; label: string }[];
}

const ListEditor = (props: ListEditorProps) => {
  const textFieldRef = useRef<HTMLDivElement | null>(null);
  const selectRef = useRef<HTMLSelectElement | null>(null);

  // eslint-disable-next-line
  const [list, setList] = useState<any[]>([]);
  const [editorLocation, setEditorLocation] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [selectorLocation, setSelectorLocation] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
  } | null>(null);
  const [lastFocusedTd, setLastFocusedTd] =
    useState<HTMLTableCellElement | null>(null);
  const [targetDataAttribute, setTargetDataAttribute] = useState<{
    index: number;
    key: string;
    type: string;
    width: string;
    lastValue: string;
  } | null>(null);
  const [selectorValue, setSelectorValue] = useState<string | null>(null);

  useEffect(() => {
    setList(props.list);
  }, [props.list]);

  useEffect(() => {
    if (props.mode === OperationMode.Edit) {
      const initialTd = document.getElementById("initialCursorPos1");
      initialTd?.focus();
    }
  }, [props.mode]);

  // リサイズ時の適用項目調整
  useEffect(() => {
    const handleResize = () => {
      // TextFieldが表示されている場合、サイズをセルに合わせる
      if (
        textFieldRef.current &&
        textFieldRef.current.style.display !== "none"
      ) {
        if (targetDataAttribute) {
          const { width } = targetDataAttribute;
          // 幅属性が動的の場合のみ
          if (width === "dynamic") {
            const widthStandard = document.getElementById("width-standard");
            if (widthStandard) {
              const rect = widthStandard.getBoundingClientRect();
              if (textFieldRef.current) {
                setEditorLocation((latest) => {
                  if (latest) {
                    return {
                      top: latest.top,
                      left: latest.left,
                      width: rect.width,
                      height: latest.height,
                    };
                  } else {
                    return null;
                  }
                });
                textFieldRef.current.style.width = `${rect.width}px`;
              }
            }
          }
        }
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [targetDataAttribute]);

  const getNextTd = useCallback(() => {
    if (lastFocusedTd) {
      let nextTd = lastFocusedTd.nextElementSibling;
      // eslint-disable-next-line
      while (nextTd && (nextTd as any).tabIndex <= 0) {
        nextTd = nextTd.nextElementSibling;
        if (nextTd === null) {
          const parentTr = lastFocusedTd.parentElement;
          if (parentTr) {
            let nextTr = parentTr.nextElementSibling;
            if (nextTr) {
              nextTd = nextTr.querySelector("td");
              // eslint-disable-next-line
              while (nextTd && (nextTd as any).tabIndex <= 0) {
                nextTd = nextTd.nextElementSibling;
              }
              if (nextTd) {
                break;
              } else {
                let lastNonNullTr;
                // eslint-disable-next-line
                while (nextTr && (nextTr as any).tabIndex <= 0) {
                  nextTr = nextTr.previousElementSibling;
                  if (nextTr) {
                    lastNonNullTr = nextTr;
                  }
                }
                if (lastNonNullTr) {
                  nextTd = lastNonNullTr.querySelector("td");
                  // eslint-disable-next-line
                  while (nextTd && (nextTd as any).tabIndex <= 0) {
                    nextTd = nextTd.nextElementSibling;
                  }
                  if (nextTd) {
                    break;
                  }
                }
              }
            }
          }
        }
      }
      return nextTd;
    } else {
      return null;
    }
  }, [lastFocusedTd]);

  const getPrevTd = useCallback(() => {
    if (lastFocusedTd) {
      let nextTd = lastFocusedTd.previousElementSibling;
      if (nextTd === null) {
        const parentTr = lastFocusedTd.parentElement;
        if (parentTr) {
          let nextTr = parentTr.previousElementSibling;
          if (nextTr) {
            nextTd = nextTr.querySelector("td");
            let lastNonNullTd;
            while (nextTd) {
              nextTd = nextTd.nextElementSibling;
              // eslint-disable-next-line
              if (nextTd && 0 < (nextTd as any).tabIndex) {
                lastNonNullTd = nextTd;
              }
            }
            if (lastNonNullTd) {
              nextTd = lastNonNullTd;
            }
          } else {
            let lastNonNullTr;
            nextTr = parentTr;
            // eslint-disable-next-line
            while (nextTr && (nextTr as any).tabIndex <= 0) {
              nextTr = nextTr.nextElementSibling;
              if (nextTr) {
                lastNonNullTr = nextTr;
              }
            }
            if (lastNonNullTr) {
              lastNonNullTr = lastNonNullTr.previousElementSibling;
              if (lastNonNullTr) {
                nextTd = lastNonNullTr.querySelector("td");
                let lastNonNullTd;
                while (nextTd) {
                  nextTd = nextTd.nextElementSibling;
                  // eslint-disable-next-line
                  if (nextTd && 0 < (nextTd as any).tabIndex) {
                    lastNonNullTd = nextTd;
                  }
                }
                if (lastNonNullTd) {
                  nextTd = lastNonNullTd;
                }
              }
            }
          }
        }
      }
      // eslint-disable-next-line
      while (nextTd && (nextTd as any).tabIndex <= 0) {
        nextTd = nextTd.previousElementSibling;
      }
      return nextTd;
    } else {
      return null;
    }
  }, [lastFocusedTd]);

  // selectのためにTABキーのみ監視
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectRef.current) {
        if (event.key === "Tab") {
          // 現在Selectorがアクティブであれば
          event.preventDefault();
          //onSelectorChange(); // 中途半端な状態は確定せず無視
          let nextTd: Element | null;
          if (event.shiftKey) {
            // 逆方向
            nextTd = getPrevTd();
          } else {
            // 順方向
            nextTd = getNextTd();
          }
          // eslint-disable-next-line
          if (nextTd && 0 < (nextTd as any).tabIndex) {
            (nextTd as HTMLElement).focus();
          }
        } else if (event.key === "Escape") {
          event.preventDefault();
          const { lastValue } = targetDataAttribute ?? {};
          if (lastValue !== undefined) {
            setSelectorValue(lastValue);
          }
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lastFocusedTd, getPrevTd, getNextTd, targetDataAttribute]);

  const onCellClicked = (event: React.MouseEvent<HTMLTableCellElement>) => {
    if (props.mode === OperationMode.Edit) {
      event.currentTarget.focus();
    }
  };

  const onCellFocused = (event: React.FocusEvent<HTMLTableCellElement>) => {
    if (props.mode === OperationMode.Edit) {
      //event.currentTarget.classList.add("focused"); 消すのが面倒
      if (event.currentTarget.tagName === "TD") {
        const { type } = event.currentTarget.dataset;
        if (type === "select") {
          setLastFocusedTd(event.currentTarget);
          const rect = event.currentTarget.getBoundingClientRect();
          setEditorLocation(null);
          setSelectorLocation({
            top: rect.top + window.scrollY,
            left: rect.left + window.scrollX,
            width: rect.width,
            height: rect.height,
          });
          // マスターからidを特定
          const selectedTask = props.taskMaster.find(
            (task) => task.label === event.currentTarget.textContent
          );
          setSelectorValue(selectedTask ? selectedTask.id : null);
          setTargetDataAttribute({
            index: parseInt(event.currentTarget.dataset.index || "0", 10),
            key: event.currentTarget.dataset.key || "",
            type: event.currentTarget.dataset.type || "",
            width: event.currentTarget.dataset.width || "static",
            lastValue: selectedTask ? selectedTask.id : "",
          });
        } else {
          // まず消す
          textFieldRef.current &&
            ((textFieldRef.current as HTMLInputElement).value = "");
          setSelectorLocation(null);
          setLastFocusedTd(event.currentTarget);
          const rect = event.currentTarget.getBoundingClientRect();
          setEditorLocation({
            top: rect.top + window.scrollY,
            left: rect.left + window.scrollX,
            width: rect.width,
            height: rect.height,
          });
          setTargetDataAttribute({
            index: parseInt(event.currentTarget.dataset.index || "0", 10),
            key: event.currentTarget.dataset.key || "",
            type: event.currentTarget.dataset.type || "",
            width: event.currentTarget.dataset.width || "static",
            lastValue: event.currentTarget.textContent || "",
          });
          const textContent = event.currentTarget.textContent || "";
          const textAlign = event.currentTarget.style.textAlign || "left";
          setTimeout(() => {
            if (textFieldRef.current) {
              textFieldRef.current.focus();
              (textFieldRef.current as HTMLInputElement).value = textContent;
              (textFieldRef.current as HTMLInputElement).style.textAlign =
                textAlign;
            }
          }, 0);
        }
      } else {
        setEditorLocation(null);
      }
    }
  };

  const onEditorKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (lastFocusedTd) {
      if (event.key === "Tab") {
        event.preventDefault();
        event.stopPropagation();
        onEditorChange();
        let nextTd: Element | null;
        if (event.shiftKey) {
          // 逆方向
          nextTd = getPrevTd();
        } else {
          // 順方向
          nextTd = getNextTd();
        }
        // eslint-disable-next-line
        if (nextTd && 0 < (nextTd as any).tabIndex) {
          (nextTd as HTMLElement).focus();
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        const { lastValue } = targetDataAttribute ?? {};
        if (textFieldRef.current) {
          (textFieldRef.current as HTMLInputElement).value = lastValue ?? "";
          (textFieldRef.current as HTMLInputElement).style.backgroundColor =
            "#BFDBEF"; // エラーが解消された時の背景色
        }
      }
    }
  };

  const onEditorChange = () => {
    if (targetDataAttribute) {
      const { index, key, type } = targetDataAttribute;
      const value = (textFieldRef.current as HTMLInputElement)?.value || "";
      // バリデーション
      if (type === "time") {
        const timePattern = /^(0[0-9]|1[0-9]|2[0-3]):([0-5][0-9])$/;
        if (!timePattern.test(value) && value !== "") {
          if (textFieldRef.current) {
            (textFieldRef.current as HTMLInputElement).style.backgroundColor =
              "#ffccff"; // エラー時の背景色
          }
        } else {
          if (textFieldRef.current) {
            (textFieldRef.current as HTMLInputElement).style.backgroundColor =
              "#BFDBEF"; // エラーが解消された時の背景色
          }
        }
      } else if (type === "number") {
        const numberPattern = /^[0-9]+$/;
        if (!numberPattern.test(value) && value !== "") {
          if (textFieldRef.current) {
            (textFieldRef.current as HTMLInputElement).style.backgroundColor =
              "#ffccff"; // エラー時の背景色
          }
        } else {
          if (textFieldRef.current) {
            (textFieldRef.current as HTMLInputElement).style.backgroundColor =
              "#BFDBEF"; // エラーが解消された時の背景色
          }
        }
      } else if (type === "text") {
        // すべて受け入れる
        if (textFieldRef.current) {
          (textFieldRef.current as HTMLInputElement).style.backgroundColor =
            "#BFDBEF"; // エラーが解消された時の背景色
        }
      }
      props.list[index][key] =
        (textFieldRef.current as HTMLInputElement)?.value ?? "";
    }
  };

  // eslint-disable-next-line
  const onSelectorChange = (event: any) => {
    const selectedValue = event.target.value;
    if (targetDataAttribute) {
      setSelectorValue(selectedValue);
      const { index, key } = targetDataAttribute;
      const label =
        props.taskMaster.find((task) => task.id === selectedValue)?.label || "";
      props.list[index][key] = label;
    }
  };

  const onEditorBlur = () => onEditorChange();
  //const onSelectorBlur = () => onSelectorChange();

  return (
    <>
      <div style={styles.content}>
        <table style={styles.table}>
          <thead style={styles.thead}>
            <tr>
              <th style={styles.thc1}>今日の作業</th>
              <th style={styles.thc2}>予定開始時間</th>
              <th style={styles.thc3}>予定終了時間</th>
              <th style={styles.thc4}>実績開始時間</th>
              <th style={styles.thc5}>実績終了時間</th>
              <th style={styles.thc6}>計画数量</th>
              <th style={styles.thc7}>実績数量</th>
              <th style={styles.thc8} id="width-standard">
                摘要項目
              </th>
              <th style={styles.thc9}>作業指示者</th>
            </tr>
          </thead>
          <tbody>
            {list.map((item, index) => {
              const tabIndex =
                props.mode === OperationMode.Edit ? index * 8 : -1;
              return (
                <tr key={index}>
                  <td
                    id={`initialCursorPos${tabIndex + 1}`}
                    tabIndex={tabIndex + 1}
                    style={styles.tbc1}
                    onClick={onCellClicked}
                    onFocus={onCellFocused}
                    data-index={index}
                    data-key="taskName"
                    data-type="select"
                    data-width="static"
                  >
                    {item.taskName}
                  </td>
                  <td
                    tabIndex={tabIndex + 2}
                    style={styles.tbc2}
                    onClick={onCellClicked}
                    onFocus={onCellFocused}
                    data-index={index}
                    data-key="plannedStartTime"
                    data-type="time"
                    data-width="static"
                  >
                    {item.plannedStartTime}
                  </td>
                  <td
                    tabIndex={tabIndex + 3}
                    style={styles.tbc3}
                    onClick={onCellClicked}
                    onFocus={onCellFocused}
                    data-index={index}
                    data-key="plannedEndTime"
                    data-type="time"
                    data-width="static"
                  >
                    {item.plannedEndTime}
                  </td>
                  <td
                    tabIndex={tabIndex + 4}
                    style={styles.tbc4}
                    onClick={onCellClicked}
                    onFocus={onCellFocused}
                    data-index={index}
                    data-key="actualStartTime"
                    data-type="time"
                    data-width="static"
                  >
                    {item.actualStartTime}
                  </td>
                  <td
                    tabIndex={tabIndex + 5}
                    style={styles.tbc5}
                    onClick={onCellClicked}
                    onFocus={onCellFocused}
                    data-index={index}
                    data-key="actualEndTime"
                    data-type="time"
                    data-width="static"
                  >
                    {item.actualEndTime}
                  </td>
                  <td
                    tabIndex={tabIndex + 6}
                    style={styles.tbc6}
                    onClick={onCellClicked}
                    onFocus={onCellFocused}
                    data-index={index}
                    data-key="plannedQuantity"
                    data-type="number"
                    data-width="static"
                  >
                    {item.plannedQuantity}
                  </td>
                  <td
                    tabIndex={tabIndex + 7}
                    style={styles.tbc7}
                    onClick={onCellClicked}
                    onFocus={onCellFocused}
                    data-index={index}
                    data-key="actualQuantity"
                    data-type="number"
                    data-width="static"
                  >
                    {item.actualQuantity}
                  </td>
                  <td
                    tabIndex={tabIndex + 7}
                    style={styles.tbc8}
                    onClick={onCellClicked}
                    onFocus={onCellFocused}
                    data-index={index}
                    data-key="remarks"
                    data-type="text"
                    data-width="dynamic"
                  >
                    {item.remarks}
                  </td>
                  <td style={styles.tbc9}>{item.assignee}</td>
                </tr>
              );
            })}
            <tr>
              <td style={styles.tbce1}>合計</td>
              <td style={styles.tbce2}></td>
              <td style={styles.tbce3}></td>
              <td style={styles.tbce4}></td>
              <td style={styles.tbce5}></td>
              <td style={styles.tbce6}></td>
              <td style={styles.tbce7}></td>
              <td style={styles.tbce8}></td>
              <td style={styles.tbce9}></td>
            </tr>
          </tbody>
        </table>
      </div>
      {props.mode === OperationMode.Edit && editorLocation && (
        <TextField
          inputRef={textFieldRef}
          sx={{
            position: "absolute",
            "& .MuiInputBase-input": {
              padding: "2px 4px", // 上下左右のパディング
            },
            top: editorLocation.top,
            left: editorLocation.left,
            width: editorLocation.width,
            height: editorLocation.height,
            zIndex: 10,
            backgroundColor: "#B1CFEB",
          }}
          onKeyDown={onEditorKeyDown}
          onChange={onEditorChange}
          onBlur={onEditorBlur}
        />
      )}
      {props.mode === OperationMode.Edit && selectorLocation && (
        <Select
          inputRef={selectRef}
          value={selectorValue}
          sx={{
            position: "absolute",
            top: selectorLocation.top,
            left: selectorLocation.left,
            width: selectorLocation.width,
            height: selectorLocation.height,
            zIndex: 10,
            backgroundColor: "#B1CFEB",
            borderRadius: "6px",
            border: "1px solid #005FCD",
          }}
          onChange={onSelectorChange}
        >
          {props.taskMaster.map((task) => (
            <MenuItem key={task.id} value={task.id}>
              {task.label}
            </MenuItem>
          ))}
        </Select>
      )}
    </>
  );
};

export default React.memo(ListEditor);
