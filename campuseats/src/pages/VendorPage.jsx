import { useMemo } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { useVendor } from "../hooks/useVendor.js";
import { useAuth } from "../hooks/useAuth.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

const CATEGORIES = ["All", "Rice", "Noodles", "Drinks", "Sides", "General"];

export function VendorPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();

  // Week 4/5: URL ?cat= + per-user saved category in localStorage
  const urlCategory = searchParams.get("cat");
  const [savedCategory, setSavedCategory] = useLocalStorage(
    user ? `ce-category-${user.uid}` : "ce-category-guest",
    "All",
  );
  const selectedCategory = urlCategory || (user ? savedCategory : "All");

  // Week 6: Pass selectedCategory so Firestore runs where('category', '==', selectedCategory)
  const { vendor, menu, loading, error } = useVendor(id, selectedCategory);

  const items = useMemo(() => {
    if (!vendor) return [];
    return menu.map((item) => ({
      ...item,
      vendorName: vendor.name,
      vendorOwnerUid: vendor.ownerUid ?? null,
    }));
  }, [menu, vendor]);

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );
  if (!vendor)
    return (
      <p>
        Vendor not found. <Link to="/">Back to vendors</Link>
      </p>
    );

  function handleSelectCategory(cat) {
    if (user) {
      setSavedCategory(cat);
    }
    if (cat === "All") {
      searchParams.delete("cat");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ cat });
    }
  }

  return (
    <section>
      <p>
        <Link to="/">← All vendors</Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">
        {vendor.location} · {vendor.openHours}
      </p>

      <div
        className="category-bar"
        style={{
          display: "flex",
          gap: "0.5rem",
          margin: "1rem 0",
          flexWrap: "wrap",
        }}
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={selectedCategory === cat ? "btn" : "btn btn-outline"}
            onClick={() => handleSelectCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <MenuList items={items} />
    </section>
  );
}

export default VendorPage;
