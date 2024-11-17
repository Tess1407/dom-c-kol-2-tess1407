// src/components/ShoppingList.js
import React, { useState } from 'react';
import Item from './Item';
import { shoppingListData } from '../data';

function ShoppingList() {
  const [items, setItems] = useState(shoppingListData.items);

  // Funkce pro odstranění položky
  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <h1>{shoppingListData.name}</h1>
      <ul>
        {items.map(item => (
          <Item key={item.id} item={item} removeItem={removeItem} />
        ))}
      </ul>
    </div>
  );
}

export default ShoppingList;
