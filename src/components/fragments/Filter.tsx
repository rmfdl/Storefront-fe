import { useState } from "react";
import { Search, Filter } from "lucide-react";

interface CategoryFilterProps {
  onCategoryChange: (category: string) => void;
  onSearchChange?: (query: string) => void;
}

export default function CategoryFilter({ onCategoryChange, onSearchChange }: CategoryFilterProps) {
  const [active, setActive] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  
  const categories = [
    "Semua",
    "Free Courses",
    "Scholarship Mentoring",
    "TOEFL/IELTS",
    "Grammar",
    "Convo",
    "English for Specific Purpose",
    "Scholarship Support Service",
    "Product Digital",
  ];

  const handleCategoryClick = (cat: string) => {
    setActive(cat);
    onCategoryChange(cat);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearchChange?.(query);
  };

  return (
    <div className="w-full bg-[#F3F4F6] py-3 sm:py-4 px-4 sm:px-6 md:px-10 rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 shadow-sm"> 
      {/* KATEGORI */}
      <ul className="flex items-center gap-3 sm:gap-6 overflow-x-auto scrollbar-hide w-full sm:w-auto">  
        {categories.map((cat) => (
          <li key={cat}>
            <button
              onClick={() => handleCategoryClick(cat)}
              className={`px-3 sm:px-5 py-2 rounded-lg text-xs sm:text-sm whitespace-nowrap transition ${
                active === cat
                  ? "bg-[#336F7A] text-white font-medium"
                  : "text-black hover:text-[#336F7A] hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          </li>
        ))}
      </ul>

      {/* SEARCH BOX */}
      <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-xl shadow-inner w-full sm:w-[220px] md:w-[260px]">  
        <Filter size={16} className="text-gray-400" />
        <input
          type="text"
          placeholder="Cari produk..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full text-sm outline-none bg-transparent"
        />
        <Search size={16} className="text-gray-500 cursor-pointer" />
      </div>
    </div>
  );
}