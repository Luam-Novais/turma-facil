import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';

interface StudentSearchInputProps {
  onSearch: (value: string) => void;
  cleanStudents: ()=> void
  placeholder?: string;
  debounceMs?: number;
  initialValue?: string;
}

export function StudentSearchInput({ onSearch, cleanStudents, placeholder = 'Buscar aluno por nome, telefone ou modalidade', debounceMs = 400, initialValue = '' }: StudentSearchInputProps) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(value.trim());
    }, debounceMs);

    return () => {
      clearTimeout(timeout);
    };
  }, [value, debounceMs]);

  function handleClear() {
    setValue('');
    cleanStudents()
  }

  return (
    <div className="flex h-12 w-full items-center gap-3 rounded-2xl border border-border bg-background px-4 shadow-sm transition-colors focus-within:border-primary">
      <Search size={20} className="shrink-0 text-muted-foreground" />

      <input type="text" value={value} onChange={(event) => setValue(event.target.value)} placeholder={placeholder} className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground" />

      {value.length > 0 && (
        <button type="button" onClick={handleClear} aria-label="Limpar pesquisa" className="shrink-0 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <X size={17} />
        </button>
      )}
    </div>
  );
}



interface StudentFilterOption {
  value: string;
  label: string;
  count?: number;
}

interface StudentFiltersProps {
  filters: StudentFilterOption[];
  selected: string;
  onChange: (value: string) => void;
}

export function StudentFilters({ filters, selected, onChange }: StudentFiltersProps) {
  return (
    <div className="flex w-full gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {filters.map((filter) => {
        const isSelected = selected === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            aria-pressed={isSelected}
            className={`
              flex shrink-0 items-center justify-center gap-1.5
              rounded-full px-4 py-2
              text-sm font-medium
              transition-colors duration-200
              ${isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/70'}
            `}
          >
            <span>{filter.label}</span>

            {filter.count !== undefined && <span>{`(${filter.count})`}</span>}
          </button>
        );
      })}
    </div>
  );
}
