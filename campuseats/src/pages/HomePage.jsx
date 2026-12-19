import { useState } from "react";
import VendorCard from "../components/VendorCard.jsx";
import { useVendors } from "../hooks/useVendors";
import { useAuth } from "../hooks/useAuth.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();
  const { user } = useAuth();

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  // key: rebuild the list (and re-read storage) whenever the user changes
  return (
    <VendorList key={user?.uid ?? "guest"} user={user} vendors={vendors} />
  );
}

function VendorList({ user, vendors }) {
  // Signed-in users: saved per user
  const [savedCategory, setSavedCategory] = useLocalStorage(
    "ce-category-" + (user?.uid ?? "guest"),
    "All",
  );
  // Guests: fixed default, never saved
  const [guestCategory, setGuestCategory] = useState("All");

  const category = user ? savedCategory : guestCategory;
  const setCategory = user ? setSavedCategory : setGuestCategory;

  const categories = [
    "All",
    ...new Set(vendors.map((v) => v.category || "General")),
  ];

  const activeCategory = categories.includes(category) ? category : "All";

  const shownVendors =
    activeCategory === "All"
      ? vendors
      : vendors.filter((v) => (v.category || "General") === activeCategory);
  return (
    <div>
      <h2 className="section-title">Campus Vendors</h2>

      <div className="filter">
        <label htmlFor="category">Category: </label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="vendor-grid">
        {shownVendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>

      {shownVendors.length === 0 && (
        <p className="muted">No vendors in this category.</p>
      )}
    </div>
  );
}

export default HomePage;
