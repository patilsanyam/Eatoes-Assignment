import { useEffect, useState } from "react";
import {
  getMenuItems,
  searchMenuItems,
  deleteMenuItem,
  toggleAvailability,
} from "../api/menu.api";
import useDebounce from "../hooks/useDebounce";
import MenuCard from "../components/MenuCard";

export default function MenuPage() {
  const [menu, setMenu] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [availability, setAvailability] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    if (debouncedSearch) {
      searchMenuItems(debouncedSearch).then(res =>
        setMenu(res.data)
      );
    } else {
      getMenuItems({ category, availability }).then(res =>
        setMenu(res.data)
      );
    }
  }, [debouncedSearch, category, availability]);

  const handleDelete = async (id) => {
    await deleteMenuItem(id);
    setMenu(menu.filter(item => item._id !== id));
  };

  const handleToggle = async (id) => {
    setMenu(menu.map(item =>
      item._id === id ? { ...item, isAvailable: !item.isAvailable } : item
    ));
    await toggleAvailability(id);
  };

  return (
    <>
      <h2>Menu Management</h2>

      <input
        placeholder="Search menu..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option>Main Course</option>
        <option>Appetizer</option>
        <option>Dessert</option>
        <option>Beverage</option>
      </select>

      <select onChange={(e) => setAvailability(e.target.value)}>
        <option value="">All</option>
        <option value="true">Available</option>
        <option value="false">Unavailable</option>
      </select>

      <div className="grid">
        {menu.map(item => (
          <MenuCard
            key={item._id}
            item={item}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        ))}
      </div>
    </>
  );
}
