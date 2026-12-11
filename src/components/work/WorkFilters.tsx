import { filterCount, WORK_FILTERS, type WorkFilter } from "@/data/projects";

type WorkFiltersProps = {
  /** Currently pressed filter */
  active: WorkFilter;
  /** Called on every click, also when the pressed button is clicked again */
  onSelect: (f: WorkFilter) => void;
};

/** Filter bar above the work grid (`.wkbar`). */
export default function WorkFilters({ active, onSelect }: WorkFiltersProps) {
  return (
    <div className="wkbar" data-rv>
      <div>
        <p className="eyb2">Filter by type</p>
        <div className="wkf" role="group" aria-label="Filter projects">
          {WORK_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              data-f={f.id}
              aria-pressed={active === f.id ? "true" : "false"}
              onClick={() => onSelect(f.id)}
            >
              {f.label} <sup>{filterCount(f.id)}</sup>
            </button>
          ))}
        </div>
      </div>
      <p className="eyb2" style={{ margin: 0 }}>
        Every cover opens the live site
      </p>
    </div>
  );
}
