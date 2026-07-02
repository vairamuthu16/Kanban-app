// import type {
//   Priority,
// } from "../types/task";

interface Props {
  value: string;

  onChange: (
    value: string
  ) => void;
}

export default function PriorityFilter({
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) =>
        onChange(
          e.target.value
        )
      }
      className="border rounded-lg p-3"
    >
      <option value="">
        All Priorities
      </option>

      <option value="Low">
        Low
      </option>

      <option value="Medium">
        Medium
      </option>

      <option value="High">
        High
      </option>
    </select>
  );
}