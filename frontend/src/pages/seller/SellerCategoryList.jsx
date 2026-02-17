import { useEffect, useState } from "react";
import axios from "axios";

const SellerCategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/seller/categories/")
      .then(response => setCategories(response.data))
      .catch(error => console.error("Error fetching categories:", error));
  }, []);

  const handleAddCategory = () => {
    axios.post("http://127.0.0.1:8000/api/seller/categories/", { name: newCategory })
      .then(response => setCategories([...categories, response.data]))
      .catch(error => console.error("Error adding category:", error));
  };

  return (
    <div>
      <h2>Manage Categories</h2>
      <ul>
        {categories.map(category => (
          <li key={category.id}>{category.name}</li>
        ))}
      </ul>
      <input 
        type="text" 
        value={newCategory} 
        onChange={(e) => setNewCategory(e.target.value)} 
        placeholder="New Category"
      />
      <button onClick={handleAddCategory}>Add Category</button>
    </div>
  );
};

export default SellerCategoryList;
