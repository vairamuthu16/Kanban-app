interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={value}
      onChange={(e) =>
        onChange(e.target.value)
      }
      className="flex-1 border rounded-lg p-3 bg-white"
    />
  );
}
