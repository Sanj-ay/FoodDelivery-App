// import axios from "axios";
// import { createContext, useEffect, useState } from "react";
// import { toast } from "react-toastify";
// import { foodImages } from "../assets/frontend_assets/assets"; // ✅ Image mapping

// export const StoreContext = createContext(null);

// const StoreContextProvider = (props) => {
//   const [cartItems, setCartItems] = useState({});
//   const url = "https://food-delivery-backend-5b6g.onrender.com";
//   const [token, setToken] = useState("");
//   const [food_list, setFoodList] = useState([]);

//   const addToCart = async (itemId) => {
//     const stringId = itemId.toString();

//     setCartItems((prev = {}) => {
//       const newCart = { ...prev };
//       newCart[stringId] = (prev[stringId] || 0) + 1;
//       return newCart;
//     });

//     if (token) {
//       try {
//         const response = await axios.post(
//           url + "/api/cart/add",
//           { itemId: stringId },
//           { headers: { token } }
//         );
//         response.data.success
//           ? toast.success("Item added to cart")
//           : toast.error("Something went wrong");
//       } catch (err) {
//         toast.error("Error adding to cart");
//       }
//     }
//   };

//   const removeFromCart = async (itemId) => {
//     const stringId = itemId.toString();

//     setCartItems((prev = {}) => {
//       const updated = { ...prev };
//       if (!updated[stringId]) return updated;
//       updated[stringId] -= 1;
//       if (updated[stringId] <= 0) delete updated[stringId];
//       return updated;
//     });

//     if (token) {
//       try {
//         const response = await axios.post(
//           url + "/api/cart/remove",
//           { itemId: stringId },
//           { headers: { token } }
//         );
//         response.data.success
//           ? toast.success("Item removed from cart")
//           : toast.error("Something went wrong");
//       } catch (err) {
//         toast.error("Error removing from cart");
//       }
//     }
//   };

//   const getTotalCartAmount = () => {
//     let totalAmount = 0;
//     for (const item in cartItems) {
//       if (cartItems[item] > 0) {
//         const itemInfo = food_list.find((product) => product._id === item);
//         if (itemInfo) {
//           totalAmount += itemInfo.price * cartItems[item];
//         }
//       }
//     }
//     return totalAmount;
//   };

//   const fetchFoodList = async () => {
//     try {
//       const response = await axios.get(url + "/api/food/list");
//       if (response.data.success) {
//         const dataWithImages = response.data.data.map((item) => ({
//           ...item,
//           image: foodImages[item.image] || "", // ✅ Match image from assets map
//         }));
//         setFoodList(dataWithImages);
//       } else {
//         alert("Error! Products are not fetching.");
//       }
//     } catch (err) {
//       alert("Failed to fetch food list");
//     }
//   };

//   const loadCardData = async (token) => {
//     try {
//       const response = await axios.post(
//         url + "/api/cart/get",
//         {},
//         { headers: { token } }
//       );
//       response.data.cartData
//         ? setCartItems(response.data.cartData)
//         : setCartItems({});
//     } catch (err) {
//       console.error("Failed to load cart data:", err);
//       setCartItems({});
//     }
//   };

//   useEffect(() => {
//     async function loadData() {
//       await fetchFoodList();
//       const savedToken = localStorage.getItem("token");
//       if (savedToken) {
//         setToken(savedToken);
//         await loadCardData(savedToken);
//       }
//     }
//     loadData();
//   }, []);

//   const contextValue = {
//     food_list,
//     cartItems,
//     setCartItems,
//     addToCart,
//     removeFromCart,
//     getTotalCartAmount,
//     url,
//     token,
//     setToken,
//   };

//   return (
//     <StoreContext.Provider value={contextValue}>
//       {props.children}
//     </StoreContext.Provider>
//   );
// };

// export default StoreContextProvider;
import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { foodImages, food_list as localFoodList } from "../assets/frontend_assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const url = "https://food-delivery-backend-5b6g.onrender.com";
  const [token, setToken] = useState("");
  const [food_list, setFoodList] = useState([]);
  const [useLocalData, setUseLocalData] = useState(false); // Toggle for testing

  const addToCart = async (itemId) => {
    const stringId = itemId.toString();
    console.log("Adding to cart:", stringId);

    setCartItems((prev = {}) => {
      const newCart = { ...prev };
      newCart[stringId] = (prev[stringId] || 0) + 1;
      console.log("New cart state:", newCart);
      return newCart;
    });

    if (token && !useLocalData) {
      try {
        const response = await axios.post(
          url + "/api/cart/add",
          { itemId: stringId },
          { headers: { token } }
        );
        if (response.data.success) {
          toast.success("Item added to cart");
        } else {
          toast.error("Something went wrong");
        }
      } catch (err) {
        console.error("Error adding to cart:", err);
        toast.error("Error adding to cart");
      }
    } else {
      // Local mode - just show success
      toast.success("Item added to cart");
    }
  };

  const removeFromCart = async (itemId) => {
    const stringId = itemId.toString();
    console.log("Removing from cart:", stringId);

    setCartItems((prev = {}) => {
      const updated = { ...prev };
      if (!updated[stringId]) return updated;
      updated[stringId] -= 1;
      if (updated[stringId] <= 0) delete updated[stringId];
      console.log("Updated cart state:", updated);
      return updated;
    });

    if (token && !useLocalData) {
      try {
        const response = await axios.post(
          url + "/api/cart/remove",
          { itemId: stringId },
          { headers: { token } }
        );
        if (response.data.success) {
          toast.success("Item removed from cart");
        } else {
          toast.error("Something went wrong");
        }
      } catch (err) {
        console.error("Error removing from cart:", err);
        toast.error("Error removing from cart");
      }
    } else {
      // Local mode - just show success
      toast.success("Item removed from cart");
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = food_list.find((product) => product._id.toString() === item.toString());
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const fetchFoodList = async () => {
    // First, try to use local data for testing
    console.log("Setting up food list...");
    
    try {
      // Use local data with proper image mapping
      const localDataWithImages = localFoodList.map(item => ({
        ...item,
        _id: item._id.toString(),
        image: item.image // Local images are already properly imported
      }));
      
      setFoodList(localDataWithImages);
      setUseLocalData(true);
      console.log(" Using food data:", localDataWithImages);
      toast.success("Loaded food data");
      
      // Optionally try to fetch from backend in background
      try {
        const response = await axios.get(url + "/api/food/list");
        if (response.data.success) {
          console.log("Backend data available:", response.data.data);
          // You can switch to backend data if needed
          // setFoodList(processBackendData(response.data.data));
          // setUseLocalData(false);
        }
      } catch (err) {
        console.log("Backend not available, continuing with local data");
      }
      
    } catch (err) {
      console.error("Error setting up food list:", err);
      toast.error("Error loading food data");
    }
  };

  const loadCardData = async (token) => {
    if (useLocalData) {
      // In local mode, cart starts empty
      setCartItems({});
      return;
    }

    try {
      const response = await axios.post(
        url + "/api/cart/get",
        {},
        { headers: { token } }
      );
      
      if (response.data.success && response.data.cartData) {
        const normalizedCartData = {};
        Object.keys(response.data.cartData).forEach(key => {
          normalizedCartData[key.toString()] = response.data.cartData[key];
        });
        setCartItems(normalizedCartData);
      } else {
        setCartItems({});
      }
    } catch (err) {
      console.error("Failed to load cart data:", err);
      setCartItems({});
    }
  };

  useEffect(() => {
    async function loadData() {
      await fetchFoodList();
      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        setToken(savedToken);
        await loadCardData(savedToken);
      }
    }
    loadData();
  }, []);

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
    url,
    token,
    setToken,
    useLocalData, // Expose for debugging
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;