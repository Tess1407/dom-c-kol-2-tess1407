// src/components/Item.js
import React from 'react';

function Item({ item, removeItem }) {
  return (
    <li>
      {item.name} <button onClick={() => removeItem(item.id)}>Odstranit</button>
    </li>
  );
}

export default Item;
