import { useState, useRef, useEffect } from 'react';
import { citySearchEngine } from '../agents/antiGravity/engines/citySearchEngine';

export default function LocationAutocomplete({
  value,
  onChange,
  placeholder = 'Where do you want to go?',
  inputClassName = '',
}) {
  const [query, setQuery] = useState(value || '');
  const [showDropdown, setShowDropdown] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setQuery(value || '');
  }, [value]);

  const filteredCities = query.trim().length > 1 
    ? citySearchEngine.search(query).slice(0, 8) 
    : [];

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const v = e.target.value;
    setQuery(v);
    onChange?.(v);
    setShowDropdown(true);
    setHighlightIndex(-1);
  };

  const handleSelect = (city) => {
    setQuery(city.name);
    onChange?.(city.name); // Keep returning string for now for compatibility, or change to city object if needed
    setShowDropdown(false);
    setHighlightIndex(-1);
  };

  const handleKeyDown = (e) => {
    if (!showDropdown || filteredCities.length === 0) {
      if (e.key === 'Escape') setShowDropdown(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightIndex((i) => (i < filteredCities.length - 1 ? i + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightIndex((i) => (i > 0 ? i - 1 : filteredCities.length - 1));
    } else if (e.key === 'Enter' && highlightIndex >= 0 && filteredCities[highlightIndex]) {
      e.preventDefault();
      handleSelect(filteredCities[highlightIndex]);
    } else if (e.key === 'Escape') {
      setShowDropdown(false);
      setHighlightIndex(-1);
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        onFocus={() => setShowDropdown(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className={inputClassName}
        autoComplete="off"
        aria-autocomplete="list"
        aria-expanded={showDropdown && filteredCities.length > 0}
      />
      {showDropdown && filteredCities.length > 0 && (
        <ul
          className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-56 overflow-auto py-1"
          role="listbox"
        >
          {filteredCities.map((city, i) => (
            <li
              key={city.id}
              role="option"
              aria-selected={i === highlightIndex}
              className={`px-4 py-2.5 cursor-pointer text-slate-700 flex justify-between items-center ${
                i === highlightIndex ? 'bg-primary-50 text-primary-700' : 'hover:bg-slate-50'
              }`}
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(city);
              }}
            >
              <div>
                <span className="font-medium">{city.name}</span>
                <span className="text-xs text-slate-400 ml-2">{city.state}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
