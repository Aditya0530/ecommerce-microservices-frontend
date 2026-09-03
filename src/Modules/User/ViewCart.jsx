
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ViewCart() {

    const userJson = localStorage.getItem("user");

    if (!userJson) {
        return <p>Please login first!</p>;
    }

    const { userId } = JSON.parse(userJson);

    const [data, setData] = useState({
        userId: '',
        orderSummary: {
            orderedProduct: [],
            grandTotal: 0
        },
        cartSummary: {
            cartProduct: [],
            totalPrice: 0
        }
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);


    // ==========================================
    // GET CART
    // ==========================================

    useEffect(() => {

        const url =
            "http://localhost:9294/user/view_Cart/" + userId;

        console.log("Cart URL:", url);

        axios.get(url)
            .then(response => {

                console.log(
                    "FULL CART RESPONSE:",
                    response.data
                );

                console.log(
                    "FIRST PRODUCT:",
                    JSON.stringify(
                        response.data.cartSummary.cartProduct[0],
                        null,
                        2
                    )
                );

                setData(response.data);
                setLoading(false);
            })
            .catch(error => {

                console.error(
                    "Cart Error:",
                    error
                );

                console.error(
                    "Backend Error:",
                    error.response?.data
                );

                setError(error);
                setLoading(false);
            });

    }, [userId]);


    // ==========================================
    // REMOVE FROM CART
    // ==========================================

    const handleRemoveFromCart = async (productId) => {

        console.log(
            "Remove from Cart clicked:",
            productId
        );

        try {

            const url =
                "http://localhost:9294/user/remove/" +
                userId +
                "/" +
                productId;

            console.log(
                "Remove Cart URL:",
                url
            );

            const response = await axios.delete(url);

            console.log(
                "Remove Cart Status:",
                response.status
            );

            console.log(
                "Remove Cart Response:",
                response.data
            );

            alert("Product removed from cart!");


            // ==========================================
            // REMOVE PRODUCT FROM SCREEN
            // ==========================================

            setData(prevData => {

                const updatedProducts =
                    prevData.cartSummary.cartProduct.filter(
                        product =>
                            product.productId !== productId
                    );


                // ==========================================
                // RECALCULATE CART TOTAL
                // ==========================================

                const updatedTotalPrice =
                    updatedProducts.reduce(
                        (total, product) =>
                            total + product.price,
                        0
                    );


                return {

                    ...prevData,

                    cartSummary: {

                        ...prevData.cartSummary,

                        cartProduct: updatedProducts,

                        totalPrice: updatedTotalPrice

                    }

                };

            });

        } catch (error) {

            console.error(
                "Remove Cart Error:",
                error
            );

            console.error(
                "Backend Status:",
                error.response?.status
            );

            console.error(
                "Backend Error:",
                error.response?.data
            );

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Failed to remove product from cart"
            );
        }
    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return <p>Loading...</p>;
    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (
            <p>
                Error: {error.message}
            </p>
        );

    }


    // ==========================================
    // DISPLAY CART
    // ==========================================

    return (

        <div>

            <h2>
                User ID: {userId}
            </h2>

            <h1>
                My Cart
            </h1>


            {/* ==========================================
                TOTAL CART PRICE
            ========================================== */}

            <h3>
                Cart Total: ₹
                {data.cartSummary.totalPrice}
            </h3>


            {/* ==========================================
                CART PRODUCTS
            ========================================== */}

            <div className="item-container">

                {data.cartSummary.cartProduct.length === 0 ? (

                    <p>
                        Your cart is empty.
                    </p>

                ) : (

                    data.cartSummary.cartProduct.map(
                        (product, index) => (

                            <div
                                className="card"
                                key={
                                    product.productId ||
                                    index
                                }
                                style={{
                                    width: "20rem",
                                    padding: "15px",
                                    margin: "15px"
                                }}
                            >

                                {/* ==========================================
                                    PRODUCT IMAGE
                                ========================================== */}

                                {product.image ? (

                                    <img
                                        src={
                                            `data:image/png;base64,${product.image}`
                                        }
                                        height="150"
                                        width="150"
                                        alt={product.brand}
                                        style={{
                                            objectFit: "contain"
                                        }}
                                    />

                                ) : (

                                    <p>
                                        No image available
                                    </p>

                                )}


                                {/* ==========================================
                                    BRAND
                                ========================================== */}

                                <p>
                                    <strong>
                                        Brand:
                                    </strong>{" "}
                                    {product.brand}
                                </p>


                                {/* ==========================================
                                    PRODUCT NAME
                                ========================================== */}

                                <p>
                                    <strong>
                                        Product:
                                    </strong>{" "}
                                    {product.productName}
                                </p>


                                {/* ==========================================
                                    DESCRIPTION
                                ========================================== */}

                                <p>
                                    <strong>
                                        Description:
                                    </strong>{" "}
                                    {product.description}
                                </p>


                                {/* ==========================================
                                    PRICE
                                ========================================== */}

                                <p>
                                    <strong>
                                        Price:
                                    </strong>{" "}
                                    ₹{product.price}
                                </p>


                                {/* ==========================================
                                    REMOVE BUTTON
                                ========================================== */}

                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={() =>
                                        handleRemoveFromCart(
                                            product.productId
                                        )
                                    }
                                >
                                    Remove from Cart
                                </button>

                            </div>

                        )
                    )

                )}

            </div>

        </div>

    );
}

export default ViewCart;
