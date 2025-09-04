export default function ClickableCheckbox({ label, value, isSelected, onToggle }) {
  return (
    <div
      className={`clickableText ${isSelected && "clickedText"}`}
      onClick={onToggle}
    >
      <label className="smallLabel">{label}</label>
      <p>{value}</p>
      <input
        type="checkbox"
        checked={isSelected}
        onChange={() => {}}
        style={{ display: "none" }}
      />
    </div>
  );
}