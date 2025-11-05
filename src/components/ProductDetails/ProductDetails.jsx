import React, { use, useEffect, useRef, useState } from "react";
import { useLoaderData, Link } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import axios from "axios";

const ProductDetails = () => {
  const product = useLoaderData();

  const {
    title,
    price_min,
    price_max,
    category,
    created_at,
    _id,
    image,
    status,
    location,
    seller_image,
    seller_name,
    condition,
    usage,
    description,
    seller_contact,
  } = product;

  const bidModalRef = useRef(null);
  const { user } = use(AuthContext);
  const [bids, setBids] = useState([]);

  const handleBidModalOpen = () => {
    bidModalRef.current.showModal();
  };

  const handleBidSubmit = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    const bidPrice = event.target.bidPrice.value;
    console.log(_id, name, email, bidPrice);
    //  ekhane bid submit er logic implement korte hobe
    const newBidData = {
      productId: _id,
      buyerName: name,
      product: title,
      buyerEmail: email,
      productPrice: price_min,
      productImage: image,
      offeredPrice: bidPrice,
      buyer_image: user?.photoURL,
      status: "Pending",
    };
    fetch(`http://localhost:3000/bids`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newBidData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        if (data.insertedId) {
          bidModalRef.current.close();
          Swal.fire({
            position: "top-center",
            icon: "success",
            title: "Your Bids has been Placed Successfully",
            showConfirmButton: false,
            timer: 1000,
          });
          // update bid list in UI and sort by offeredPrice descending
          setBids((prevBids) => {
          const updated = [...prevBids, newBidData];
            return updated.sort((a, b) => b.offeredPrice - a.offeredPrice);
            
          });
          
        };
      });
  };

  useEffect(() => {
    axios.get(`http://localhost:3000/products/bids/${_id}`)
      .then(data => {
        console.log('inner axios', data)
        setBids(data.data)
    })
  }, [_id, user]);
  // useEffect(() => {
  //   fetch(`http://localhost:3000/products/bids/${_id}`, {
  //     headers: {
  //       authorization: `Bearer ${user.accessToken}`,
  //     }
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       // console.log(data);
  //       setBids(data);
  //     });
  // }, [_id, user]);

  return (
    <div className="min-h-screen bg-[#F9FAFB] px-4 py-8 md:px-10">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 p-4 md:p-4">
        {/* Back Link */}
        <Link
          to="/allProducts"
          className="text-sm text-gray-500 hover:text-purple-600 font-medium flex items-center gap-1 mb-5"
        >
          ← Back To Products
        </Link>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          {title}
        </h1>

        {/* Category Badge */}
        <div className="mb-4">
          <span className="badge badge-outline text-purple-600 border-purple-300">
            {category}
          </span>
        </div>

        {/* Price Section */}
        <div className="text-green-600 text-xl md:text-2xl font-semibold mb-6">
          ${price_min} - {price_max}
          <p className="text-sm text-gray-500 font-normal mt-1">
            Price starts from
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-6">
            {/* Product Image */}
            {image && (
              <img
                src={image}
                alt={title}
                className="w-full h-72 object-cover rounded-lg border border-gray-200"
              />
            )}

            {/* Description Card */}
            <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-800 mb-3">
                Product Description
              </h2>

              <div className="flex items-center text-sm text-gray-700 mb-3">
                <p>
                  <span className="font-medium text-gray-900">Condition:</span>{" "}
                  {condition}
                </p>
                <span className="mx-3">|</span>
                <p>
                  <span className="font-medium text-gray-900">Usage Time:</span>{" "}
                  {usage}
                </p>
              </div>

              <p className="text-sm text-gray-600 leading-relaxed">
                {description}
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Product Details */}
            <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-3">
                Product Details
              </h3>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Product ID:</span> {_id}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                <span className="font-medium">Posted:</span>{" "}
                {new Date(created_at).toLocaleDateString()}
              </p>
            </div>

            {/* Seller Info */}
            <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">
                Seller Information
              </h3>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={seller_image}
                  alt={seller_name}
                  className="w-12 h-12 rounded-full object-cover border"
                />
                <div>
                  <p className="font-medium text-gray-800">{seller_name}</p>
                  <p className="text-xs text-gray-500">{seller_contact}</p>
                </div>
              </div>
              <p className="text-sm text-gray-700">
                <span className="font-medium">Location:</span> {location}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                <span className="font-medium">Status:</span>{" "}
                <span
                  className={`badge ${
                    status === "On Sale"
                      ? "badge-success text-white"
                      : "badge-warning text-black"
                  }`}
                >
                  {status}
                </span>
              </p>
            </div>

            {/* Button */}
            <div>
              <button
                onClick={handleBidModalOpen}
                className="btn btn-primary w-full text-white font-medium mt-auto"
              >
                I Want Buy This Product
              </button>
              {/* modal  */}
              <dialog
                ///// eta implement kora hoyece useRef diye
                ref={bidModalRef}
                className="modal modal-bottom sm:modal-middle"
              >
                <div className="modal-box">
                  <h3 className="font-bold text-lg text-center">
                    Give Seller Your Offered Price
                  </h3>

                  {/* form  */}
                  <form onSubmit={handleBidSubmit} className="mt-4">
                    <fieldset className="fieldset">
                      {/* name  */}
                      <label className="label">Name-</label>
                      <input
                        type="text"
                        name="name"
                        className="input"
                        defaultValue={user?.displayName}
                        readOnly
                      />
                      {/* email  */}
                      <label className="label">Email-</label>
                      <input
                        type="email"
                        name="email"
                        className="input"
                        defaultValue={user?.email}
                        readOnly
                      />
                      {/* bid your price  */}
                      <label className="label">Place Your Bid Price-</label>
                      <input
                        type="text"
                        className="input"
                        name="bidPrice"
                        placeholder="Enter your offered price"
                        required
                      />

                      <button className="btn btn-neutral mt-4">
                        Submit Your Bid Price
                      </button>
                    </fieldset>
                  </form>

                  <div className="modal-action">
                    <form method="dialog">
                      {/* if there is a button in form, it will close the modal */}
                      <button className="btn">Cancel</button>
                    </form>
                  </div>
                </div>
              </dialog>
            </div>
          </div>
        </div>
      </div>
      {/* Bids for this Product  */}
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 p-6 md:p-8 mt-3">
        <h2 className="text-3xl font-bold">
          Bids For This Product:-{" "}
          <span className="text-primary">{bids.length}</span>
        </h2>

          <div className="bg-gray-50 min-h-screen flex items-center justify-center p-6">
            <div className="overflow-x-auto w-full max-w-5xl bg-white rounded-xl shadow border border-gray-200">
              <table className="table w-full text-sm">
                {/* Table Head */}
                <thead className="bg-gray-100 text-gray-700">
                  <tr className="text-left">
                    <th className="py-3 px-4 font-semibold">SL No</th>
                    <th className="py-3 px-4 font-semibold">Product</th>
                    <th className="py-3 px-4 font-semibold">Seller</th>
                    <th className="py-3 px-4 font-semibold">Bid Price</th>
                    <th className="py-3 px-4 font-semibold text-center">
                      Actions
                    </th>
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody>
                  {bids.map((bid, index) => (
                    <tr key={bid._id} className="border-t hover:bg-gray-50">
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
                          <p className="text-xs text-gray-500">{bid.productPrice} Taka.</p>
                        </div>
                      </td>

                      {/* Seller Column */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img className="w-8 h-8 rounded-full" src={bid.buyer_image} alt="" />
                          <div>
                            <p className="font-medium text-gray-800">
                              {bid.buyerName}
                            </p>
                            <p className="text-xs text-gray-500">{bid.buyerEmail}</p>
                          </div>
                        </div>
                      </td>

                      {/* Bid Price */}
                      <td className="py-3 px-4 font-semibold text-gray-800">
                        ${bid.offeredPrice}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-center space-x-2">
                        <button className="px-3 py-1 border border-green-500 text-green-600 rounded-md text-sm hover:bg-green-50">
                          Accept Offer
                        </button>
                        <button className="px-3 py-1 border border-red-400 text-red-500 rounded-md text-sm hover:bg-red-50">
                          Reject Offer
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
  );
};

export default ProductDetails;
