import { MdDeleteForever } from "react-icons/md";
import { FaPlusCircle } from "react-icons/fa";
import IconButton from "./IconButton";

export default function DynamicTextareas({
  items,
  setItems,
  labelPrefix,
  maxItems = Infinity,
  fieldKey = "text",
  edit,
  emptyField,
}) {
  const handleAdd = () => {
    if (items.length < maxItems) {
      setItems([...items, { id: Date.now(), [fieldKey]: "" }]); //setItems(updated array) bubbles back up
    }
  };

  const handleRemove = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleChange = (id, value) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [fieldKey]: value } : item
      )
    );
  };

  return (
    <>
      {items.map((item, i) => (
        <div key={item.id} className="formItem">
          <div className="spacedItemsWrapper">
            <label className="smallLabel">
              {`${labelPrefix} ${i + 1}`}
            </label>
            {edit && (
              <button
                type="button"
                className="iconButton"
                onClick={() => handleRemove(item.id)}
              >
                <MdDeleteForever />
              </button>
            )}
          </div>

          {edit ? (
            <textarea
              value={item[fieldKey]}
              onChange={(e) => handleChange(item.id, e.target.value)}
            />
          ) : item[fieldKey].length > 0 ? (
            <p>{item[fieldKey]}</p>
          ) : (
            emptyField
          )}
        </div>
      ))}

      {edit && (
        items.length < maxItems ? (
          <IconButton
            changeClass="textButton"
            func={handleAdd}
            icon={<FaPlusCircle />}
            text={labelPrefix}
          />
        ) : (
          <div className="formItem">
            <div className="formInfo">You can enter max. {maxItems} {labelPrefix.toLowerCase()}s</div>
          </div>
        )
      )}
    </>
  );
}