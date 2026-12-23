
import { useState } from "react";
import {
  Search,
  ShoppingBag,
  ShoppingCart,
  User,
  Menu,
  X,
  SlidersHorizontal,
  MessageCircle
} from "lucide-react";

import '../styles/ShopPage.css'
// Dummy bike data
const bikes = [
  {
    id: 1,
    name: "Road Bike S2",
    brand: "Acme",
    category: "Road Bikes",
    price: 57990,
    old_price: 67990,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600",
    colors: ["#111111", "#e3242b"],
    enquire_only: false
  },
  {
    id: 2,
    name: "Mountain Bike X1",
    brand: "Trek",
    category: "Mountain Bikes",
    price: 45990,
    old_price: 52990,
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600",
    colors: ["#222222", "#ffffff"],
    enquire_only: false
  },
  {
    id: 3,
    name: "Urban Cycle Pro",
    brand: "Giant",
    category: "City Bikes",
    price: 32990,
    old_price: 38990,
    badge: "",
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600",
    colors: ["#222222", "#e3242b"],
    enquire_only: true
  },
  {
    id: 4,
    name: "Speed Racer 500",
    brand: "Acme",
    category: "Road Bikes",
    price: 65990,
    old_price: 72990,
    badge: "New",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=600",
    colors: ["#111111", "#dddddd"],
    enquire_only: false
  },
  {
    id: 5,
    name: "Trail Blazer",
    brand: "Trek",
    category: "Mountain Bikes",
    price: 48990,
    old_price: 55990,
    badge: "Limited",
    image: "https://images.unsplash.com/photo-1544191696-15693072a8e2?w=600",
    colors: ["#333333", "#25a55f"],
    enquire_only: false
  },
  {
    id: 6,
    name: "Classic City Bike",
    brand: "Giant",
    category: "City Bikes",
    price: 28990,
    old_price: null,
    badge: "",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600",
    colors: ["#222222", "#eeeeee"],
    enquire_only: true
  },
  {
    id: 7,
    name: "Adventure X",
    brand: "Trek",
    category: "Mountain Bikes",
    price: 52990,
    old_price: 59990,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600",
    colors: ["#111111", "#e3242b"],
    enquire_only: false
  },
  {
    id: 8,
    name: "Road Master",
    brand: "Acme",
    category: "Road Bikes",
    price: 74990,
    old_price: 82990,
    badge: "New",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=600",
    colors: ["#222222", "#ffffff"],
    enquire_only: false
  },
  {
    id: 9,
    name: "City Cruiser",
    brand: "Giant",
    category: "City Bikes",
    price: 35990,
    old_price: null,
    badge: "",
    image: "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=600",
    colors: ["#333333", "#e3242b"],
    enquire_only: false
  }
];

const PAGE = 6;

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState([]);
  const [brand, setBrand] = useState([]);
  const [sort, setSort] = useState("featured");
  const [limit, setLimit] = useState(PAGE);
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [cart, setCart] = useState([]);

  const categories = [...new Set(bikes.map(b => b.category))];
  const brands = [...new Set(bikes.map(b => b.brand))];

  // Search and filter
//   let results = bikes.filter(bike => {
//     const matchSearch =
//       `${bike.name} ${bike.brand}`.toLowerCase().includes(search.toLowerCase());

//     const matchCategory =
//       category.length === 0 || category.includes(bike.category);

//     const matchBrand =
//       brand.length === 0 || brand.includes(bike.brand);

//     return matchSearch && matchCategory && matchBrand;
//   });

//   // Sorting
//   if (sort === "low") {
//     results = [...results].sort((a, b) => a.price - b.price);
//   }

//   if (sort === "high") {
//     results = [...results].sort((a, b) => b.price - a.price);
//   }

  // Filter selection
//   const toggleFilter = (value, selected, setSelected) => {
//     setSelected(
//       selected.includes(value)
//         ? selected.filter(item => item !== value)
//         : [...selected, value]
//     );
//     setLimit(PAGE);
//   };

  // Dummy add to cart
//   const addToCart = (id) => {
//     setCart([...cart, id]);
//     alert("Bike added to cart!");
//   };

  return (
    <>
     

      <div className=" ">

        {/* Filter sidebar */}
        <aside className={drawer ? "filters open" : "filters"}>

          <div className="filters-head">
            <h2>Filters</h2>
            <span>results.length items</span>

            <button className="close" onClick={() => setDrawer(false)}>
              <X />
            </button>
          </div>

          <div className="filters-body">

            <details open>
              <summary>Categories</summary>

              {categories.map(item => (
                <label key={item}>
                  <input
                    type="checkbox"
                    // checked={category.includes(item)}
                    // onChange={() =>
                    //   toggleFilter(item, category, setCategory)
                    // }
                  />
                  {item}
                </label>
              ))}
            </details>

            <details open>
              <summary>Brands</summary>

              {brands.map(item => (
                <label key={item}>
                  <input
                    type="checkbox"
                    // checked={brand.includes(item)}
                    // onChange={() =>
                    //   toggleFilter(item, brand, setBrand)
                    // }
                  />
                  {item}
                </label>
              ))}
            </details>

          </div>

          <button className="clear" onClick={() => {
            setCategory([]);
            setBrand([]);
            setLimit(PAGE);
          }}>
            Clear all filters
          </button>
        </aside>

        {/* Product section */}
        <section className="shop-content">

          <div className="toolbar">

            <label className="search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search bikes by name or brand..."
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setLimit(PAGE);
                }}
              />
            </label>

            <button className="filter-btn" onClick={() => setDrawer(true)}>
              <SlidersHorizontal size={18} />
              Filters
            </button>

            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>

          </div>

          <p className="result-count">
            {/* Showing {Math.min(limit, results.length)} of {results.length} results */}
          </p>

          {/* Bike cards */}
          <div className="grid">

            {/* {results.slice(0, limit).map(bike => (

              <article className="card" key={bike.id}>

                {bike.badge && (
                  <span className={`badge ${bike.badge.toLowerCase()}`}>
                    {bike.badge}
                  </span>
                )}

                <div className="product-image">
                  <img src={bike.image} alt={bike.name} />
                </div>

                <div className="info">

                  <h3>{bike.name}</h3>
                  <small>{bike.brand}</small>

                  <div className="price-row">

                    <div>
                      <strong>
                        ₹{bike.price.toLocaleString("en-IN")}
                      </strong>

                      {bike.old_price && (
                        <del>
                          ₹{bike.old_price.toLocaleString("en-IN")}
                        </del>
                      )}
                    </div>

                    <div className="colors">
                      {bike.colors.map(color => (
                        <i key={color} style={{ background: color }} />
                      ))}
                    </div>

                  </div>

                  {bike.enquire_only ? (
                    <a
                      className="btn whatsapp"
                      href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("I'm interested in " + bike.name)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={18} />
                      Enquire
                    </a>
                  ) : (
                    <button
                      className="btn"
                      onClick={() => addToCart(bike.id)}
                    >
                      <ShoppingBag size={18} />
                      Add to cart
                    </button>
                  )}

                </div>
              </article>

            ))} */}

          </div>

          {/* {limit < results.length && ( */}
            <button
              className="more"
              onClick={() => setLimit(limit + PAGE)}
            >
              Load more
            </button>
          {/* )} */}

          {/* {results.length === 0 && ( */}
            <p className="empty">No bikes found.</p>
          {/* )} */}

        </section>
      </div>
    </>
  );
}
