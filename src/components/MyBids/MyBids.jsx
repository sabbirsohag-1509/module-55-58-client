import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";

const MyBids = () => {
  const { user } = use(AuthContext);
  const [bids, setBids] = useState([]);

  useEffect(() => {
    // Fetch bids for the logged-in user
    if (user?.email) {
      fetch(`http://localhost:3000/bids?email=${user?.email}`, {
        headers: {
          authorization: `Bearer ${user.accessToken}`, 
        }
      })
        .then((res) => res.json())
        .then((data) => {
          // console.log("User Bids:", data);
          setBids(data);
        });
    }
  }, [user?.email]);

  const handleRemoveBid = (_id) => {
    //   console.log("Remove Bid clicked");
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/bids/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire({
                title: "Deleted!",
                text: "Your Bid has been deleted.",
                icon: "success",
              });
                //
                const remainingBids = bids.filter(bid => bid._id !== _id)
                setBids(remainingBids);
            }
          });
      }
    });
  };

  return (
    (
      <div>
        <h2 className="text-3xl font-bold text-center pt-5">
          My Bids:<span className="text-primary"> {bids.length}</span>
        </h2>
        <div>
          <div className="bg-gray-50 min-h-screen flex items-center justify-center p-6">
            <div className="overflow-x-auto w-full max-w-5xl bg-white rounded-xl shadow border border-gray-200">
              <table className="table w-full text-sm">
                {/* Table Head */}
                <thead className="bg-gray-100 text-gray-700">
                  <tr className="text-left">
                    <th className="py-3 px-4 font-bold">SL No</th>
                    <th className="py-3 px-4 font-bold">Product</th>
                    <th className="py-3 px-4 font-bold">Seller</th>
                    <th className="py-3 px-4 font-bold">Bid Price</th>
                    <th className="py-3 px-4 font-bold">Status</th>
                    <th className="py-3 px-4 font-bold text-center">Actions</th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                  {bids.map((bid, index) => (
                    <tr key={bid.id} className="border-t hover:bg-gray-50">
                      <td className="py-3 px-4">{index + 1}</td>

                      {/* Product Column */}
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src={bid.productImage}
                          alt={bid.product}
                          className="w-10 h-10 object-cover rounded-md"
                        />
                        <div>
                          <p className="font-medium text-gray-800">
                            {bid.product}
                          </p>
                          <p className="text-xs text-gray-500">
                            {bid.productPrice} Taka.
                          </p>
                        </div>
                      </td>

                      {/* Seller Column */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            className="w-8 h-8 rounded-full"
                            src={bid.buyer_image}
                            alt=""
                          />
                          <div>
                            <p className="font-medium text-gray-800">
                              {bid.buyerName}
                            </p>
                            <p className="text-xs text-gray-500">
                              {bid.buyerEmail}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Bid Price */}
                      <td className="py-3 px-4 font-semibold text-gray-800">
                        ${bid.offeredPrice}
                      </td>
                      {/* status  */}

                      <td className="py-3 px-4 font-semibold text-gray-800">
                        {bid.status === "Pending" ? (
                          <button className="badge badge-warning text-sm">
                            {bid.status}
                          </button>
                        ) : (
                          <button className="badge badge-success text-sm">
                            {bid.status}
                          </button>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-center space-x-2">
                        <button
                          onClick={() => handleRemoveBid(bid._id)}
                          className="px-3 py-1 border border-red-500 text-red-600 rounded-md text-sm hover:bg-green-50 cursor-pointer"
                        >
                          Remove Bid
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default MyBids;
