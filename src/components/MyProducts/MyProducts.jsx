import React, { use, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../../context/AuthContext';

const MyProducts = () => {
    const { user } = use(AuthContext);
    const [products, setProducts] = useState([]);
  
    useEffect(() => { 
        fetch(`http://localhost:3000/newProduct?email=${user?.email}`)
            .then(res => res.json())
        .then(data => {setProducts(data)})
    },[user])

      const handleDelete = (_id) => {
        Swal.fire({
        title: "Are you sure?",
        text: "This product will be deleted permanently!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
          fetch(`http://localhost:3000/products/${_id}`,
              { method: "DELETE" })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your product has been removed.", "success");
              setProducts(products.filter((item) => item._id !== _id));
            }
          });
      }
    });
  };


    return (
        <div className="max-w-6xl mx-auto bg-white rounded-xl shadow border border-gray-200 overflow-x-auto">
        <table className="table w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr className="text-left">
              <th className="py-3 px-4 font-bold">SL No</th>
              <th className="py-3 px-4 font-bold">Image</th>
              <th className="py-3 px-4 font-bold">Product Name</th>
              <th className="py-3 px-4 font-bold">Category</th>
              <th className="py-3 px-4 font-bold">Price</th>
              <th className="py-3 px-4 font-bold">Status</th>
              <th className="py-3 px-4 font-bold text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, index) => (
              <tr key={p._id} className="border-t hover:bg-gray-50">
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-10 h-10 object-cover rounded-md"
                  />
                </td>
                <td className="py-3 px-4 font-medium text-gray-800">
                  {p.title}
                </td>
                <td className="py-3 px-4 text-gray-600">{p.category}</td>
                <td className="py-3 px-4 font-semibold text-gray-800">
                  ৳ {p.price}
                </td>
                <td className="py-3 px-4">
                  {p.status === "Available" ? (
                    <button className="badge badge-success text-sm">
                      {p.status}
                    </button>
                  ) : (
                    <button className="badge badge-warning text-sm">
                      {p.status}
                    </button>
                  )}
                </td>
                <td className="py-3 px-4 text-center space-x-2">
                  <button
                    onClick={() => Swal.fire("Edit option coming soon!")}
                    className="px-3 py-1 border border-blue-500 text-blue-600 rounded-md text-sm hover:bg-blue-50"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="px-3 py-1 border border-red-500 text-red-600 rounded-md text-sm hover:bg-red-50"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
};

export default MyProducts;