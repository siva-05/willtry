import { useState } from "react";
import { useContentStore } from "../store/useContentStore";
import { Filter, X, Calendar, Tag } from "lucide-react";

const GENRES = ["All", "History", "Science", "Technology", "Sports", "Entertainment", "Politics", "General"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const GENRE_ICONS = {
  History: "📚",
  Science: "🔬",
  Technology: "💻",
  Sports: "⚽",
  Entertainment: "🎬",
  Politics: "🏛️",
  General: "⭐",
  All: "🌐"
};

function FilterPanel() {
  const { getAllTopics } = useContentStore();
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [showDateFilter, setShowDateFilter] = useState(false);

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  const handleGenreChange = (genre) => {
    setSelectedGenre(genre);
    applyFilters(genre, selectedMonth, selectedYear);
  };

  const handleMonthChange = (month) => {
    setSelectedMonth(month);
    applyFilters(selectedGenre, month, selectedYear);
  };

  const handleYearChange = (year) => {
    setSelectedYear(year);
    applyFilters(selectedGenre, selectedMonth, year);
  };

  const applyFilters = (genre, month, year) => {
    const params = {};
    
    if (genre !== "All") {
      params.genre = genre;
    }
    
    if (month) {
      params.month = (MONTHS.indexOf(month) + 1).toString();
      params.year = year.toString();
    }
    
    getAllTopics(params);
  };

  const clearFilters = () => {
    setSelectedGenre("All");
    setSelectedMonth("");
    setSelectedYear(currentYear);
    setShowDateFilter(false);
    getAllTopics({});
  };

  const hasActiveFilters = selectedGenre !== "All" || selectedMonth;

  return (
    <div className="space-y-2 md:space-y-3">
      {/* Header */}
      <div className="flex items-center gap-2 px-2 py-1">
        <Filter className="w-4 h-4 text-cyan-400" />
        <h3 className="text-slate-100 font-semibold text-sm">Discover</h3>
      </div>

      {/* Genre Section */}
      <div className="bg-gradient-to-br from-slate-700/40 to-slate-800/40 rounded-lg p-2 md:p-3 backdrop-blur-sm border border-slate-600/30">
        <label className="text-slate-300 text-xs font-semibold tracking-wide block mb-2 md:mb-3 uppercase">
          <Tag className="w-3 h-3 inline mr-1" />
          By Genre
        </label>
        <div className="flex flex-wrap gap-1.5 md:gap-2">
          {GENRES.map((genre) => (
            <button
              key={genre}
              onClick={() => handleGenreChange(genre)}
              className={`px-2 md:px-3 py-1.5 md:py-2 rounded-full text-xs md:text-xs font-medium transition-all duration-200 flex items-center gap-1 ${
                selectedGenre === genre
                  ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30 scale-105"
                  : "bg-slate-700/60 text-slate-300 hover:bg-slate-600/80 hover:text-slate-100"
              }`}
            >
              <span>{GENRE_ICONS[genre]}</span>
              <span className="hidden sm:inline">{genre}</span>
              <span className="sm:hidden">{genre.length > 6 ? genre.substring(0, 4) : genre}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Date Filter Toggle */}
      <button
        onClick={() => setShowDateFilter(!showDateFilter)}
        className={`w-full px-2 md:px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-2 ${
          showDateFilter
            ? "bg-gradient-to-r from-pink-500/30 to-purple-500/30 border border-pink-400/50 text-slate-100"
            : "bg-slate-700/40 border border-slate-600/30 text-slate-300 hover:bg-slate-700/60"
        }`}
      >
        <Calendar className="w-3 h-3 md:w-4 md:h-4" />
        <span className="text-xs md:text-sm flex-1 text-left truncate">{selectedMonth ? `${selectedMonth} ${selectedYear}` : "Filter by Date"}</span>
        <span className="text-xs flex-shrink-0">{showDateFilter ? "−" : "+"}</span>
      </button>

      {/* Date Filter Expanded */}
      {showDateFilter && (
        <div className="bg-gradient-to-br from-slate-700/40 to-slate-800/40 rounded-lg p-2 md:p-3 backdrop-blur-sm border border-slate-600/30 space-y-2 md:space-y-3 animate-in fade-in slide-in-from-top-2">
          {/* Month */}
          <div>
            <label className="text-slate-300 text-xs font-semibold tracking-wide block mb-1.5 md:mb-2 uppercase">
              Month
            </label>
            <select
              value={selectedMonth}
              onChange={(e) => handleMonthChange(e.target.value)}
              className="w-full bg-slate-800/60 text-slate-200 text-xs md:text-sm rounded-lg p-2 border border-slate-600/50 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
            >
              <option value="">Select Month</option>
              {MONTHS.map((month) => (
                <option key={month} value={month}>
                  {month}
                </option>
              ))}
            </select>
          </div>

          {/* Year */}
          <div>
            <label className="text-slate-300 text-xs font-semibold tracking-wide block mb-1.5 md:mb-2 uppercase">
              Year
            </label>
            <select
              value={selectedYear}
              onChange={(e) => handleYearChange(parseInt(e.target.value))}
              className="w-full bg-slate-800/60 text-slate-200 text-xs md:text-sm rounded-lg p-2 border border-slate-600/50 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400/50 transition-all"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Active Filters Indicator & Clear Button */}
      {hasActiveFilters && (
        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-2 flex items-center justify-between">
          <span className="text-xs text-cyan-300 font-medium truncate">
            {selectedGenre !== "All" && `${selectedGenre}`}
            {selectedMonth && selectedGenre !== "All" && " • "}
            {selectedMonth && `${selectedMonth}`}
          </span>
          <button
            onClick={clearFilters}
            className="p-1 hover:bg-cyan-500/20 rounded transition-colors flex-shrink-0"
            title="Clear filters"
          >
            <X className="w-3 h-3 md:w-4 md:h-4 text-cyan-400" />
          </button>
        </div>
      )}
    </div>
  );
}

export default FilterPanel;
