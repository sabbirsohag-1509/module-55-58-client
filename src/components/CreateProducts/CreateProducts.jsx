import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const CreateProducts = () => {
  const { user } = useContext(AuthContext);

  // 🟢 Handle form submit (POST)
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.target;
    const image = form.image.value;
    const title = form.name.value;
    const category = form.category.value;
    const price = form.price.value;
    const status = form.status.value;

    // New fields
    const price_min = form.price_min?.value || "";
    const price_max = form.price_max?.value || "";
    const usage = form.condition?.value || "";
    const description = form.description?.value || "";
    const seller_image = form.seller_image?.value || "";
    const seller_name = form.seller_name?.value || "";
    const seller_contact = form.seller_contact?.value || "";

    const newProduct = {
      title,
      price_min,
      price_max,
      usage,
      description,
      seller_image,
      seller_name,
      seller_contact,
      image,
      category,
      price,
      status,
      sellerEmail: user?.email,
      sellerName: user?.displayName,
    };
    console.log("New Product:", newProduct);

    // fetch(`http://localhost:3000/products`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(newProduct),
    // })
    //   .then((res) => res.json())
    //   .then((data) => {
    //     console.log("Created Product Data", data);
    //     Swal.fire("Success!", "Product added successfully!", "success");
    //     form.reset();
    //   })
    //   .catch((err) => console.error(err));

    axios.post("http://localhost:3000/products", newProduct)
      .then((data) => {
      console.log("axios post", data.data);
      if (data.data.insertedId) {
        Swal.fire("Success!", "Product added successfully!", "success");
        form.reset();
      }
    });

  };

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      {/* ---- Form Section ---- */}
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6 border border-gray-200 mb-8">
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
          🛍️ Add New Product
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {/* Existing fields */}
          <input
            type="text"
            name="image"
            placeholder="Product Image URL"
            className="border p-2 rounded-md w-full"
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            className="border p-2 rounded-md w-full"
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            className="border p-2 rounded-md w-full"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            className="border p-2 rounded-md w-full"
            required
          />
          <select
            name="status"
            defaultValue="Available"
            className="border p-2 rounded-md w-full"
          >
            <option value="Available">Available</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>

          {/* New fields */}
          <input
            type="number"
            name="price_min"
            placeholder="Minimum Price"
            className="border p-2 rounded-md w-full"
          />
          <input
            type="number"
            name="price_max"
            placeholder="Maximum Price"
            className="border p-2 rounded-md w-full"
          />
          <input
            type="text"
            name="condition"
            placeholder="Condition (New/Used)"
            className="border p-2 rounded-md w-full"
          />
          <input
            type="text"
            name="description"
            placeholder="Description"
            className="border p-2 rounded-md w-full"
          />
          <input
            type="text"
            name="seller_image"
            defaultValue={user?.photoURL}
            className="border p-2 rounded-md w-full"
          />
          <input
            type="text"
            name="seller_name"
            defaultValue={user?.displayName}
            className="border p-2 rounded-md w-full"
          />
          <input
            type="text"
            name="seller_contact"
            defaultValue={user?.email}
            className="border p-2 rounded-md w-full"
          />

          <button
            type="submit"
            className="col-span-1 md:col-span-2 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
          >
            ➕ Add To Products
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProducts;
