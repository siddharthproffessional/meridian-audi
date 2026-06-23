import { Select } from '../ui/Field.jsx';
import { SORTS } from '../../hooks/useInventoryFilters.js';

/* Sort selector wired to the SORTS map. */
export default function SortDropdown({ value, onChange }) {
  return (
    <Select
      id="sort"
      label={null}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Sort results"
      className="min-w-[200px]"
    >
      {Object.entries(SORTS).map(([key, { label }]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </Select>
  );
}
