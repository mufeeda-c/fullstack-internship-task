import React, { useState } from 'react';
import {
    Filter,
    SlidersHorizontal,
    X,
    ChevronUp,
    ChevronDown,
    Search,
    ArrowUpDown,
} from 'lucide-react';

export interface FilterOption {
    id: string;
    label: string;
}

export interface FilterData {
    categories: FilterOption[];
    brands: FilterOption[];
}

export interface SelectedFilters {
    categories: string[];
    brands: string[];
}

interface FilterSidebarProps {
    filterData: FilterData;
    selectedFilters: SelectedFilters;
    totalItems: number;
    isLoading?: boolean;
    onToggleFilter: (type: keyof SelectedFilters, id: string) => void;
    onClearAll: () => void;
    onSortChange?: (sortValue: string) => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
    filterData,
    selectedFilters,
    totalItems,
    isLoading = false,
    onToggleFilter,
    onClearAll,
    onSortChange,
}) => {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [openCategories, setOpenCategories] = useState(true);
    const [openBrands, setOpenBrands] = useState(true);
    const [brandQuery, setBrandQuery] = useState('');

    const filteredBrands = filterData.brands.filter((b) =>
        b.label.toLowerCase().includes(brandQuery.toLowerCase())
    );

    const renderFilterSections = () => {
        if (isLoading) {
            return (
                <div className="space-y-4 animate-pulse">
                    <div className="h-5 w-24 bg-gray-200 rounded" />
                    <div className="h-4 w-full bg-gray-100 rounded" />
                    <div className="h-4 w-4/5 bg-gray-100 rounded" />
                    <div className="h-5 w-24 bg-gray-200 rounded mt-6" />
                    <div className="h-4 w-full bg-gray-100 rounded" />
                </div>
            );
        }

        return (
            <div className="divide-y divide-gray-200">

                {/* Categories */}
                <div className="pb-5">
                    <button
                        type="button"
                        onClick={() => setOpenCategories(!openCategories)}
                        className="flex w-full items-center justify-between font-bold text-gray-900 text-base mb-4"
                    >
                        <span>Categories</span>
                        {openCategories ? (
                            <ChevronUp className="h-4 w-4 text-gray-500" />
                        ) : (
                            <ChevronDown className="h-4 w-4 text-gray-500" />
                        )}
                    </button>

                    {openCategories && (
                        <div className="space-y-3">
                            {filterData.categories.map((cat) => (
                                <label key={cat.id} className="flex items-center gap-3 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={selectedFilters.categories.includes(cat.id)}
                                        onChange={() => onToggleFilter('categories', cat.id)}
                                        className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                                    />
                                    <span className="text-sm text-gray-700 hover:text-black">
                                        {cat.label}
                                    </span>
                                </label>
                            ))}
                        </div>
                    )}
                </div>

                {/* Brands */}
                <div className="pt-5">
                    <button
                        type="button"
                        onClick={() => setOpenBrands(!openBrands)}
                        className="flex w-full items-center justify-between font-bold text-gray-900 text-base mb-4"
                    >
                        <span>Brands</span>
                        {openBrands ? (
                            <ChevronUp className="h-4 w-4 text-gray-500" />
                        ) : (
                            <ChevronDown className="h-4 w-4 text-gray-500" />
                        )}
                    </button>

                    {openBrands && (
                        <div>
                            <div className="relative mb-4">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={brandQuery}
                                    onChange={(e) => setBrandQuery(e.target.value)}
                                    placeholder="Filter options..."
                                    className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm focus:border-black focus:bg-white focus:outline-none"
                                />
                            </div>

                            <div className="max-h-60 overflow-y-auto space-y-3 pr-1">
                                {filteredBrands.length > 0 ? (
                                    filteredBrands.map((brand) => (
                                        <label key={brand.id} className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={selectedFilters.brands.includes(brand.id)}
                                                onChange={() => onToggleFilter('brands', brand.id)}
                                                className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                                            />
                                            <span className="text-sm text-gray-700 hover:text-black">
                                                {brand.label}
                                            </span>
                                        </label>
                                    ))
                                ) : (
                                    <p className="text-xs text-gray-400">No brands found</p>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    return (
        <>
            {/* MOBILE TOP BAR */}
            <div className="lg:hidden flex items-center justify-between bg-white rounded-full border border-gray-200 px-3 py-2 shadow-sm mb-4">
                <button
                    type="button"
                    onClick={() => setIsMobileOpen(true)}
                    className="flex items-center gap-2 !bg-black text-white px-5 py-2.5 rounded-full text-sm font-semibold"
                >
                    
                    <SlidersHorizontal className="h-4 w-4" />
                    <span>Filters</span>
                </button>

                <span className="text-sm text-gray-600">
                    <strong className="text-gray-900 font-bold">{totalItems}</strong> items
                </span>

                <div className="relative flex items-center">
                    <ArrowUpDown className="h-3.5 w-3.5 text-gray-500 absolute left-3 pointer-events-none" />
                    <select
                        onChange={(e) => onSortChange?.(e.target.value)}
                        className="appearance-none bg-gray-50 border border-gray-200 rounded-full pl-8 pr-6 py-2 text-xs font-bold uppercase text-gray-800 focus:outline-none"
                    >
                        <option value="featured">Sort</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {/* MOBILE DRAWER */}
            {isMobileOpen && (
                <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
                    <div
                        className="fixed inset-0 bg-black/40 backdrop-blur-xs"
                        onClick={() => setIsMobileOpen(false)}
                    />

                    <div className="relative z-10 flex w-full max-w-sm flex-col bg-white h-full shadow-2xl">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                            <h2 className="text-lg font-bold text-gray-900">Filters

                            </h2>
                            <button
                                onClick={() => setIsMobileOpen(false)}
                                className="p-1.5 rounded-full hover:bg-gray-100"
                            >

                                <X className="h-5 w-5 text-gray-500" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto px-6 py-5">
                            {renderFilterSections()}
                        </div>

                        <div className="grid grid-cols-2 gap-3 p-4 border-t border-gray-200 bg-white">
                            <button
                                type="button"
                                onClick={onClearAll}
                                className="w-full py-3 rounded-full border border-gray-300 text-sm font-semibold text-gray-900 hover:bg-gray-50"
                            >
                                Clear All
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsMobileOpen(false)}
                                className="w-full py-3 rounded-full bg-black text-sm font-semibold text-white hover:bg-gray-800"
                            >
                                Show {totalItems} Items
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* DESKTOP SIDEBAR */}
            <aside className="hidden lg:flex flex-col w-72 shrink-0 bg-white rounded-2xl border border-gray-200 p-5 shadow-xs h-fit sticky top-6">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-gray-200">
                    <div className="flex items-center gap-2 font-bold text-gray-900 text-lg">
                        <Filter className="h-4 w-4 stroke-[2.2]" />
                        <span>Filters</span>
                    </div>
                    <span className="bg-gray-100 text-gray-800 text-xs font-bold px-2.5 py-1 rounded-md">
                        {totalItems} Items
                    </span>
                </div>

                {renderFilterSections()}

                <button
                    type="button"
                    onClick={onClearAll}
                    className="mt-6 w-full py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-gray-900 hover:bg-gray-50 transition"
                >
                    Clear All Filters
                </button>
            </aside>
        </>
    );
};


// 1. Replace DUMMY_FILTER_DATA with a useState populated by fetch('/api/filters').
// 2. Replace DUMMY_BIKES with a useState populated by fetch('/api/bikes')