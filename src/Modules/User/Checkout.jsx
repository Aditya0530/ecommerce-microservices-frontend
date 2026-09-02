import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Checkout() {

    const navigate = useNavigate();

    // ==============================
    // GET LOGGED-IN USER
    // ==============================

    const storedUser = localStorage.getItem("user");

    // ==============================
    // GET BUY NOW PRODUCT
    // ==============================

    const storedProduct = localStorage.getItem("buyNowProduct");

    const user = storedUser
        ? JSON.parse(storedUser)
        : null;

    const product = storedProduct
        ? JSON.parse(storedProduct)
        : null;

    const userId = user?.userId;

    // ==============================
    // STATE
    // ==============================

    const [quantity, setQuantity] = useState(1);

    const [address, setAddress] = useState({
        pincode: "",
        city: "",
        area: "",
        contactNo: ""
    });

    // ==============================
    // CHECK CHECKOUT DATA
    // ==============================

    if (!product || !userId) {

        return (
            <div className="container mt-5 text-center">

                <h4>
                    Invalid checkout request
                </h4>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/")}
                >
                    Go Home
                </button>

            </div>
        );
    }

    // ==============================
    // PRICE
    // ==============================

    const price = Number(product.price);

    const totalAmount = price * quantity;

    const deliveryCharges = 100;

    const grandTotal =
        totalAmount + deliveryCharges;

    // ==============================
    // ADDRESS CHANGE
    // ==============================

    const handleAddressChange = (e) => {

        const { name, value } = e.target;

        setAddress({
            ...address,
            [name]: value
        });
    };

    // ==============================
    // PLACE ORDER
    // ==============================

    const handlePlaceOrder = async (e) => {

        e.preventDefault();

        // ==============================
        // QUANTITY VALIDATION
        // ==============================

        if (quantity <= 0) {

            alert("Quantity must be greater than 0");

            return;
        }

        if (quantity > product.quantityAvailable) {

            alert(
                `Only ${product.quantityAvailable} quantity available`
            );

            return;
        }

        // ==============================
        // ADDRESS VALIDATION
        // ==============================

        if (
            !address.pincode ||
            !address.city ||
            !address.area ||
            !address.contactNo
        ) {

            alert(
                "Please enter complete delivery address"
            );

            return;
        }

        try {

            // ==============================
            // ORDER OBJECT
            // ==============================

            const order = {

                quantity: quantity,

                requestAmount: totalAmount,

                address: {

                    pincode: Number(address.pincode),

                    city: address.city,

                    area: address.area,

                    contactNo: Number(address.contactNo)

                }

            };

            console.log(
                "User ID:",
                userId
            );

            console.log(
                "Product ID:",
                product.productId
            );

            console.log(
                "Order Request:",
                order
            );

            // ==============================
            // API URL
            // ==============================

            const url =
                `http://localhost:9294/user/place_Order/${userId}/${product.productId}`;

            console.log(
                "API URL:",
                url
            );

            // ==============================
            // PLACE ORDER
            // ==============================

            const response = await axios.patch(
                url,
                order
            );

            console.log(
                "Order Response:",
                response.data
            );

            // ==============================
            // SUCCESS
            // ==============================

            alert(
                "Order placed successfully!"
            );

            // Remove selected product
            localStorage.removeItem(
                "buyNowProduct"
            );

            // Go home
            navigate("/");

        } catch (error) {

            console.error(
                "Order Error:",
                error
            );

            if (error.response) {

                console.log(
                    "Backend Status:",
                    error.response.status
                );

                console.log(
                    "Backend Response:",
                    error.response.data
                );

                alert(
                    typeof error.response.data === "string"
                        ? error.response.data
                        : JSON.stringify(
                            error.response.data
                        )
                );

            } else {

                alert(
                    "Failed to place order. Check backend."
                );
            }
        }
    };

    // ==============================
    // UI
    // ==============================

    return (

        <div className="container mt-4">

            <h2 className="text-center mb-4">
                Checkout
            </h2>

            <div className="row">

                {/* ================= PRODUCT ================= */}

                <div className="col-md-5">

                    <div className="card p-3">

                        {product.productImages &&
                            product.productImages.length > 0 && (

                                <img
                                    src={
                                        "data:image/jpeg;base64," +
                                        product.productImages[0].imageData
                                    }
                                    height="200"
                                    alt={product.productName}
                                />

                            )}

                        <h4 className="mt-3">
                            {product.productName}
                        </h4>

                        <p>
                            {product.description}
                        </p>

                        <p>
                            <b>Price:</b> ₹{price}
                        </p>

                        <p>
                            <b>Available Stock:</b>{" "}
                            {product.quantityAvailable}
                        </p>

                    </div>

                </div>

                {/* ================= CHECKOUT ================= */}

                <div className="col-md-7">

                    <div className="card p-4">

                        <h4>
                            Delivery Details
                        </h4>

                        <form
                            onSubmit={handlePlaceOrder}
                        >

                            {/* ================= QUANTITY ================= */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Quantity
                                </label>

                                <input
                                    type="number"
                                    className="form-control"
                                    min="1"
                                    max={
                                        product.quantityAvailable
                                    }
                                    value={quantity}
                                    onChange={(e) =>
                                        setQuantity(
                                            Number(e.target.value)
                                        )
                                    }
                                />

                            </div>

                            {/* ================= PINCODE ================= */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Pincode
                                </label>

                                <input
                                    type="number"
                                    name="pincode"
                                    className="form-control"
                                    value={address.pincode}
                                    onChange={
                                        handleAddressChange
                                    }
                                    placeholder="Enter pincode"
                                />

                            </div>

                            {/* ================= CITY ================= */}

                            <div className="mb-3">

                                <label className="form-label">
                                    City
                                </label>

                                <input
                                    type="text"
                                    name="city"
                                    className="form-control"
                                    value={address.city}
                                    onChange={
                                        handleAddressChange
                                    }
                                    placeholder="Enter city"
                                />

                            </div>

                            {/* ================= AREA ================= */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Area
                                </label>

                                <input
                                    type="text"
                                    name="area"
                                    className="form-control"
                                    value={address.area}
                                    onChange={
                                        handleAddressChange
                                    }
                                    placeholder="Enter area"
                                />

                            </div>

                            {/* ================= CONTACT ================= */}

                            <div className="mb-3">

                                <label className="form-label">
                                    Contact Number
                                </label>

                                <input
                                    type="number"
                                    name="contactNo"
                                    className="form-control"
                                    value={address.contactNo}
                                    onChange={
                                        handleAddressChange
                                    }
                                    placeholder="Enter contact number"
                                />

                            </div>

                            {/* ================= SUMMARY ================= */}

                            <hr />

                            <h5>
                                Order Summary
                            </h5>

                            <p>
                                Product Price:
                                <b> ₹{price}</b>
                            </p>

                            <p>
                                Quantity:
                                <b> {quantity}</b>
                            </p>

                            <p>
                                Product Total:
                                <b> ₹{totalAmount}</b>
                            </p>

                            <p>
                                Delivery Charges:
                                <b> ₹{deliveryCharges}</b>
                            </p>

                            <h4>
                                Grand Total:
                                <b> ₹{grandTotal}</b>
                            </h4>

                            {/* ================= PLACE ORDER ================= */}

                            <button
                                type="submit"
                                className="btn btn-success w-100 mt-3"
                            >
                                Place Order
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Checkout;