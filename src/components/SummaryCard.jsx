import { useState } from 'react';
import {
  IconMapPin,
  IconBuilding,
  IconStar,
  IconCalendar,
  IconUsers,
  IconCopy,
  IconCheck,
  TRAVEL_MODE_ICONS,
} from './Icons';

function formatCurrency(n) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n);
}

// Copy text: same format as before (previous data) — plain text, no icons in clipboard
function getCopyText(summary) {
  if (summary.error) return summary.error;
  const lines = [
    `Trip Summary — ${summary.destination}`,
    `Hotel: ${summary.hotel} (${summary.rating}★)`,
    `Duration: ${summary.days} day(s) | Travelers: ${summary.travelers}`,
    `Travel: ${summary.travelMode}`,
  ];
  if (summary.hotelCost != null) {
    lines.push(`Hotel cost: ${formatCurrency(summary.hotelCost)}`);
    lines.push(`Food cost: ${formatCurrency(summary.foodCost)}`);
    lines.push(`Transport cost: ${formatCurrency(summary.transportCost)}`);
  }
  lines.push(`Total estimated cost: ${formatCurrency(summary.total)}`);
  lines.push(`Cost per person: ${formatCurrency(summary.perPerson)}`);
  return lines.join('\n');
}

export default function SummaryCard({
  summary,
  onHotelChange,
  booked,
  onFinalizeBook,
  isLoggedIn,
  hasSubscription,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = getCopyText(summary);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const TravelModeIcon = summary.travelMode ? TRAVEL_MODE_ICONS[summary.travelMode] : null;
  const hotels = summary.hotels || [];
  const canChangeHotel = hotels.length > 1 && typeof onHotelChange === 'function';

  if (summary.error) {
    return (
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
        <p className="text-amber-800">{summary.error}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-md">
      <h3 className="text-lg font-bold text-slate-800 p-6 pb-0">Your Trip Summary</h3>

      {summary.hotelImage && (
        <div className="px-6 pt-4">
          <img
            src={summary.hotelImage}
            alt={summary.hotel}
            className="w-full h-48 object-cover rounded-lg"
          />
        </div>
      )}

      <dl className="p-6 space-y-3 text-slate-700">
        <div className="flex items-center gap-3">
          <span className="flex-shrink-0"><IconMapPin /></span>
          <div className="flex justify-between flex-1">
            <dt className="text-slate-500">Destination</dt>
            <dd className="font-medium">{summary.destination}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex-shrink-0"><IconBuilding /></span>
          <div className="flex justify-between flex-1">
            <dt className="text-slate-500">Hotel</dt>
            <dd className="font-medium">{summary.hotel}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex-shrink-0"><IconStar /></span>
          <div className="flex justify-between flex-1">
            <dt className="text-slate-500">Hotel rating</dt>
            <dd className="font-medium">{summary.rating} ★</dd>
          </div>
        </div>

        {canChangeHotel && (
          <div className="pt-2 pb-1">
            <label className="block text-sm font-medium text-slate-600 mb-2">Change hotel (by rating)</label>
            <div className="flex flex-wrap gap-2">
              {hotels
                .slice()
                .sort((a, b) => b.rating - a.rating)
                .map((h, i) => {
                  const idx = summary.hotels.indexOf(h);
                  const isSelected = summary.selectedHotelIndex === idx;
                  return (
                    <button
                      key={h.name}
                      type="button"
                      onClick={() => onHotelChange(idx)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                        isSelected
                          ? 'bg-primary-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {h.rating} ★ — {h.name}
                    </button>
                  );
                })}
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          <span className="flex-shrink-0"><IconCalendar /></span>
          <div className="flex justify-between flex-1">
            <dt className="text-slate-500">Days</dt>
            <dd className="font-medium">{summary.days}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex-shrink-0"><IconUsers /></span>
          <div className="flex justify-between flex-1">
            <dt className="text-slate-500">Travelers</dt>
            <dd className="font-medium">{summary.travelers}</dd>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {TravelModeIcon && <span className="flex-shrink-0"><TravelModeIcon /></span>}
          <div className="flex justify-between flex-1">
            <dt className="text-slate-500">Travel mode</dt>
            <dd className="font-medium">{summary.travelMode}</dd>
          </div>
        </div>
        {summary.hotelCost != null && (
          <>
            <div className="flex justify-between text-sm pl-8">
              <dt className="text-slate-500">Hotel cost</dt>
              <dd>{formatCurrency(summary.hotelCost)}</dd>
            </div>
            <div className="flex justify-between text-sm pl-8">
              <dt className="text-slate-500">Food cost</dt>
              <dd>{formatCurrency(summary.foodCost)}</dd>
            </div>
            <div className="flex justify-between text-sm pl-8">
              <dt className="text-slate-500">Transport cost</dt>
              <dd>{formatCurrency(summary.transportCost)}</dd>
            </div>
          </>
        )}
        <div className="border-t border-slate-200 pt-3 mt-3 flex justify-between">
          <dt className="text-slate-600 font-medium">Total estimated budget</dt>
          <dd className="font-bold text-primary-600">{formatCurrency(summary.total)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-600 font-medium">Cost per person</dt>
          <dd className="font-bold text-primary-600">{formatCurrency(summary.perPerson)}</dd>
        </div>
      </dl>

      <div className="p-6 pt-0 flex flex-col sm:flex-row gap-3">
        {booked ? (
          <div className="flex-1 py-3 px-4 rounded-xl bg-green-50 border border-green-200 text-green-800 font-medium flex items-center justify-center gap-2">
            <IconCheck className="w-5 h-5 text-green-600" />
            Booking confirmed!
          </div>
        ) : !isLoggedIn ? (
          <button
            type="button"
            onClick={onFinalizeBook}
            className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition shadow-md flex items-center justify-center gap-2"
          >
            Login to book hotel
          </button>
        ) : !hasSubscription ? (
          <button
            type="button"
            onClick={onFinalizeBook}
            className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition shadow-md flex items-center justify-center gap-2"
          >
            Purchase subscription to book
          </button>
        ) : (
          <button
            type="button"
            onClick={onFinalizeBook}
            className="flex-1 bg-primary-600 text-white py-3 rounded-xl font-semibold hover:bg-primary-700 transition shadow-md flex items-center justify-center gap-2"
          >
            <IconCheck className="w-5 h-5" />
            Finalize & Book Hotel
          </button>
        )}
        <button
          type="button"
          onClick={handleCopy}
          className="flex-1 py-3 rounded-xl border-2 border-primary-600 text-primary-600 font-medium hover:bg-primary-50 transition flex items-center justify-center gap-2"
        >
          {copied ? (
            <>
              <IconCheck className="w-5 h-5" />
              Copied!
            </>
          ) : (
            <>
              <IconCopy className="w-5 h-5" />
              Copy Summary
            </>
          )}
        </button>
      </div>
    </div>
  );
}
