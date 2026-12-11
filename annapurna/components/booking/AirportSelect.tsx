import { useId } from "react";
import { AIRPORT_GROUPS, airportLabel, getAirportById } from "@/lib/airports";
import { useLang } from "@/components/ui/LangProvider";
import { cn } from "@/lib/cn";

const OTHER = "OTHER";

/** An airport code, or a place the customer typed because it is not in the list. */
export interface Place {
  id: string;
  other: string;
}

/** What goes in the message: the English name with the code, which the booking system uses. */
export function placeText(place: Place): string {
  if (place.id === OTHER) return place.other.trim();
  const airport = getAirportById(place.id);
  return airport ? airportLabel(airport) : "";
}

export const FIELD_CLASS =
  "mt-1.5 h-11 w-full min-w-0 rounded-lg border border-black/15 bg-white px-3 text-sm text-dark outline-none focus:border-primary focus:ring-2 focus:ring-primary/20";

interface AirportSelectProps {
  label: string;
  value: Place;
  onChange: (place: Place) => void;
  error?: string;
}

export function AirportSelect({ label, value, onChange, error }: AirportSelectProps) {
  const { lang, t } = useLang();
  const id = useId();

  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={id} className="text-sm font-medium text-dark">
        {label}
      </label>
      <select
        id={id}
        value={value.id}
        onChange={(e) => onChange({ ...value, id: e.target.value })}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(FIELD_CLASS, error && "border-secondary")}
      >
        <option value="">{t.bookChoose}</option>
        {AIRPORT_GROUPS.map((group) => (
          <optgroup key={group.label.en} label={group.label[lang]}>
            {group.airports.map((airport) => (
              <option key={airport.id} value={airport.id}>
                {airportLabel(airport, lang)}
              </option>
            ))}
          </optgroup>
        ))}
        <option value={OTHER}>{t.bookOther}</option>
      </select>
      {value.id === OTHER && (
        <input
          type="text"
          value={value.other}
          maxLength={60}
          onChange={(e) => onChange({ ...value, other: e.target.value })}
          aria-label={`${label}: ${t.bookOtherName}`}
          placeholder={t.bookOtherName}
          className={FIELD_CLASS}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-secondary-dark">
          {error}
        </p>
      )}
    </div>
  );
}
