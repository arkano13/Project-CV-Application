import React from "react";
import "../styles/buttons.css";

function EditSaveButtons({ onSave, onEdit, saveLabel="Add info", editLabel="Edit info",  isDisabled=false}) {
  return (
    <div>
      <button className="buttons save" type="button" onClick={onSave} disabled={isDisabled}>
        {saveLabel}
      </button>
      <button  className="buttons edit" type="button" onClick={onEdit}>
        {editLabel}
      </button>
    </div>
  );
}   

export default EditSaveButtons;