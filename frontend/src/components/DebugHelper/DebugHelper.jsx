import React, { useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import { foodImages } from '../assets/frontend_assets/assets';

const DebugHelper = () => {
  const { food_list, cartItems } = useContext(StoreContext);

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: 'white', 
      border: '1px solid #ccc', 
      padding: '10px', 
      maxWidth: '300px', 
      maxHeight: '400px', 
      overflow: 'auto',
      zIndex: 1000,
      fontSize: '12px'
    }}>
      <h4>Debug Info</h4>
      
      <h5>Food List (first 3 items):</h5>
      {food_list.slice(0, 3).map((item, index) => (
        <div key={index} style={{ marginBottom: '10px', border: '1px solid #eee', padding: '5px' }}>
          <div><strong>ID:</strong> {item._id}</div>
          <div><strong>Name:</strong> {item.name}</div>
          <div><strong>Image:</strong> {item.image ? 'Present' : 'Missing'}</div>
          <div><strong>Image URL:</strong> {item.image?.substring(0, 50)}...</div>
          {item.image && (
            <img 
              src={item.image} 
              alt="test" 
              style={{ width: '30px', height: '30px', objectFit: 'cover' }}
              onError={() => console.log('Image failed:', item.image)}
            />
          )}
        </div>
      ))}
      
      <h5>Cart Items:</h5>
      <div>{Object.keys(cartItems).length} items in cart</div>
      {Object.entries(cartItems).map(([id, qty]) => (
        <div key={id}>{id}: {qty}</div>
      ))}
      
      <h5>Available Images:</h5>
      <div>Total foodImages: {Object.keys(foodImages).length}</div>
      <div>Sample keys: {Object.keys(foodImages).slice(0, 3).join(', ')}</div>
    </div>
  );
};

export default DebugHelper;