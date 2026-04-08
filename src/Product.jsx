import { useState } from 'react';

function Product({ name, price }) {
  const [editMode, setEditMode] = useState(false);
  const [localName, setLocalName] = useState(name);

  return (
    <div className="product">
      {editMode ? (
        <input
          type="text"
          value={localName}
          onChange={(e) => setLocalName(e.target.value)}
          placeholder="Enter product name"
        />
      ) : (
        <h1>{localName}</h1>
      )}
      <br/>
      <p>Price: ${price}</p>
      <button onClick={() => setEditMode(!editMode)}>
        {editMode ? 'Save' : 'Edit'}
      </button>
    </div>
    
  );
}

export default Product;