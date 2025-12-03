import React, { useContext } from "react";
import "./FoodItem.css";
import { assets } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  const stringId = id.toString(); 
  const quantity = cartItems[stringId] || 0;

 
  const displayImage = image || assets.logo; 

  const handleAddToCart = () => {
    console.log("Adding to cart:", stringId); 
    addToCart(stringId);
  };

  const handleRemoveFromCart = () => {
    console.log("Removing from cart:", stringId); 
    removeFromCart(stringId);
  };

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img 
          src={displayImage} 
          alt={name} 
          className="food-item-image" 
          onError={(e) => {
            console.log("Image failed to load:", displayImage);
            e.target.src = assets.logo; 
          }}
        />
        {!quantity ? (
          <img
            className="add"
            onClick={handleAddToCart}
            src={assets.add_icon_white}
            alt="add"
          />
        ) : (
          <div className="food-item-counter">
            <img
              onClick={handleRemoveFromCart}
              src={assets.remove_icon_red}
              alt="remove"
            />
            <p>{quantity}</p>
            <img
              onClick={handleAddToCart}
              src={assets.add_icon_green}
              alt="add more"
            />
          </div>
        )}
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price"> ₹{price}</p>
      </div>
    </div>
  );
};

export default FoodItem;