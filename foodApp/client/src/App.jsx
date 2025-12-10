import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const [foodName, setFoodName] = useState("");
  const [days, setDays] = useState("");
  const [foodList, setFoodList] = useState([]);
  const [newFoodNames, setNewFoodNames] = useState({}); // each food item has its own update input

  // Fetch food list on load
  useEffect(() => {
    getFoodList();
  }, []);

  const getFoodList = () => {
    axios
      .get("http://localhost:3000/read") // backend is on 3001
      .then((response) => setFoodList(response.data))
      .catch((err) => console.log("Error fetching food list:", err));
  };

  // Add new item
  const addList = () => {
    if (!foodName || days === "") return alert("Please enter both fields!");

    axios
      .post("http://localhost:3000/insert", {
        foodName: foodName,
        daysSinceIAte: Number(days),
      })
      .then(() => {
        getFoodList();
        setFoodName("");
        setDays("");
      })
      .catch((err) => console.log("Error adding food:", err));
  };

  // Update item
  const updateFood = (id) => {
    const newFoodName = newFoodNames[id];
    if (!newFoodName) return alert("Enter new food name!");
    axios
      .put("http://localhost:3000/update", { id, newFoodName })
      .then(() => getFoodList())
      .catch((err) => console.log("Error updating food:", err));
  };

  // Delete item
  const deleteFood = (id) => {
    axios
      .delete(`http://localhost:3000/delete/${id}`)
      .then(() => getFoodList())
      .catch((err) => console.log("Error deleting food:", err));
  };

  return (
    <div className="container">
      <h1> Food Tracker</h1>

      <div className="add-food">
        <h2>Add Food</h2>
        <label>Food Name</label>
        <input
          type="text"
          placeholder="Enter food name"
          value={foodName}
          onChange={(e) => setFoodName(e.target.value)}
        />
        <label>Days Since I Ate</label>
        <input
          type="number"
          placeholder="Enter number of days"
          value={days}
          onChange={(e) => setDays(e.target.value)}
        />
        <button onClick={addList}>Add to List</button>
      </div>

      <hr />

      <div className="food-list">
        <h2>Food List</h2>
        {foodList.length === 0 ? (
          <p>No food items yet. Add some!</p>
        ) : (
          foodList.map((val) => (
            <div key={val._id} className="food">
              <div className="food-info">
                <h3>{val.foodName}</h3>
                <p>Days Since I Ate: {val.daysSinceIAte}</p>
              </div>
              <div className="food-actions">
                <input
                  type="text"
                  placeholder="New Food Name..."
                  value={newFoodNames[val._id] || ""}
                  onChange={(e) =>
                    setNewFoodNames({
                      ...newFoodNames,
                      [val._id]: e.target.value,
                    })
                  }
                />
                <button onClick={() => updateFood(val._id)}>Update</button>
                <button onClick={() => deleteFood(val._id)} className="delete">
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default App;
