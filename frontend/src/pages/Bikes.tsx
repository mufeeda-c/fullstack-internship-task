import React, { useState, useMemo } from 'react';
import {
  FilterSidebar,
  type FilterData,
  type SelectedFilters,
} from '../components/bikes/FilterSidebar';
import { Search } from 'lucide-react';

// 1. Dummy Filter Options (Matches your screenshots)
const DUMMY_FILTER_DATA: FilterData = {
  categories: [
    { id: 'gravel', label: 'Gravel Bike' },
    { id: 'hybrid', label: 'Hybrid' },
    { id: 'kids', label: 'Kids' },
    { id: 'mountain', label: 'Mountain Bikes' },
    { id: 'road', label: 'Road Bikes' },
    { id: 'single-speed', label: 'Single Speed Cycles' },
  ],
  brands: [
    { id: 'actuo', label: 'ACTUO' },
    { id: 'alligator', label: 'ALLIGATOR' },
    { id: 'ashima', label: 'ASHIMA' },
    { id: 'be-positive', label: 'BE POSITIVE' },
    { id: 'bnb-rack', label: 'BnB Rack' },
    { id: 'bontrager', label: 'BONTRAGER' },
    { id: 'cannondale', label: 'Cannondale' },
    { id: 'cateye', label: 'CATEYE' },
    { id: 'polygon', label: 'POLYGON' },
  ],
};

// 2. Dummy Bikes List
const DUMMY_BIKES = [
  {
    id: '1',
    name: 'POLYGON Strattos S3',
    brandId: 'polygon',
    brandLabel: 'POLYGON',
    categoryId: 'road',
    price: 57990,
    oldPrice: 67990,
    trending: true,
    image: 'https://unsplash.com',
  },
  {
    id: '2',
    name: 'Cannondale Trail 8',
    brandId: 'cannondale',
    brandLabel: 'Cannondale',
    categoryId: 'mountain',
    price: 44500,
    oldPrice: 51000,
    trending: true,
    image: 'https://unsplash.com',
  },
  {
    id: '3',
    name: 'POLYGON Bend R2 Gravel',
    brandId: 'polygon',
    brandLabel: 'POLYGON',
    categoryId: 'gravel',
    price: 72990,
    oldPrice: 82000,
    trending: false,
    image: 'https://unsplash.com',
  },
  {
    id: '4',
    name: 'ACTUO Urban Hybrid 700C',
    brandId: 'actuo',
    brandLabel: 'ACTUO',
    categoryId: 'hybrid',
    price: 21500,
    oldPrice: 25999,
    trending: false,
    image: 'https://unsplash.com',
  },
  {
    id: '5',
    name: 'BE POSITIVE Junior 20"',
    brandId: 'be-positive',
    brandLabel: 'BE POSITIVE',
    categoryId: 'kids',
    price: 9499,
    oldPrice: 11999,
    trending: false,
    image: 'https://unsplash.com',
  },
  {
    id: '6',
    name: 'ACTUO Fixie Single Speed',
    brandId: 'actuo',
    brandLabel: 'ACTUO',
    categoryId: 'single-speed',
    price: 12990,
    oldPrice: 15500,
    trending: true,
    image: 'https://unsplash.com',
  },
];

export default function Bikes() {
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>({
    categories: [],
    brands: [],
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Filter & Sort the dummy data in real time
  const filteredBikes = useMemo(() => {
    return DUMMY_BIKES.filter((bike) => {
      const matchesCategory =
        selectedFilters.categories.length === 0 ||
        selectedFilters.categories.includes(bike.categoryId);

      const matchesBrand =
        selectedFilters.brands.length === 0 ||
        selectedFilters.brands.includes(bike.brandId);

      const matchesSearch =
        bike.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bike.brandLabel.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesBrand && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      return 0;
    });
  }, [selectedFilters, searchQuery, sortBy]);

  const handleToggleFilter = (type: keyof SelectedFilters, id: string) => {
    setSelectedFilters((prev) => ({
      ...prev,
      [type]: prev[type].includes(id)
        ? prev[type].filter((item) => item !== id)
        : [...prev[type], id],
    }));
  };

  const handleClearAll = () => {
    setSelectedFilters({ categories: [], brands: [] });
    setSearchQuery('');
  };

  return (
    
    <div className="min-h-screen bg-gray-50 px-4 py-6 lg:px-8">
        <div className='pt-25'> 

        </div>
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        {/* LEFT: Responsive Filter Sidebar */}
        <FilterSidebar
          filterData={DUMMY_FILTER_DATA}
          selectedFilters={selectedFilters}
          totalItems={filteredBikes.length}
          onToggleFilter={handleToggleFilter}
          onClearAll={handleClearAll}
          onSortChange={(val) => setSortBy(val)}
        />

        {/* RIGHT: Search Bar + Product Grid */}
        <main className="flex-1">
          {/* Top Search Input (Matches Image 3) */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bikes by name or brand..."
              className="w-full rounded-full border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm text-gray-800 shadow-xs focus:border-black focus:outline-none"
            />
          </div>

          {/* Results Count Text */}
          <p className="text-sm text-gray-600 mb-5">
            Showing <strong className="text-gray-900">{filteredBikes.length}</strong> of{' '}
            <strong className="text-gray-900">{DUMMY_BIKES.length}</strong> results
          </p>

          {/* Bikes Grid */}
          {filteredBikes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBikes.map((bike) => (
                <div
                  key={bike.id}
                  className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs hover:shadow-md transition flex flex-col"
                >
                  <div className="relative h-48 w-full mb-4 bg-gray-100 rounded-xl overflow-hidden">
                    {bike.trending && (
                      <span className="absolute top-3 left-3 bg-purple-600 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                        Trending
                      </span>
                    )}
                    <img
                      src={bike.image}
                      alt={bike.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <h3 className="font-bold text-gray-900 text-base truncate">
                    {bike.name}
                  </h3>
                  <p className="text-xs font-medium text-gray-500 uppercase mt-0.5">
                    {bike.brandLabel}
                  </p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-extrabold text-gray-900">
                      ₹{bike.price.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-gray-400 line-through">
                      ₹{bike.oldPrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="mt-4 w-full bg-black text-white py-2.5 rounded-full text-sm font-semibold hover:bg-gray-800 transition"
                  >
                    View Details
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
              <p className="text-gray-500 font-medium">No bikes match your selected filters.</p>
              <button
                type="button"
                onClick={handleClearAll}
                className="mt-3 text-sm font-bold text-black underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
