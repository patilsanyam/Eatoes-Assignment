export default function MenuCard({ item, onDelete, onToggle }) {
  return (
    <div className="card">
      <h4>{item.name}</h4>
      <p>{item.category}</p>
      <p>₹{item.price}</p>

      <span className={item.isAvailable ? "badge green" : "badge red"}>
        {item.isAvailable ? "Available" : "Unavailable"}
      </span>

      <button onClick={() => onToggle(item._id)}>
        Toggle
      </button>

      <button onClick={() => onDelete(item._id)}>
        Delete
      </button>
    </div>
  );
}
