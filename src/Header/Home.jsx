import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {

    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    // ==========================================
    // GET ALL PRODUCTS
    // ==========================================
    useEffect(() => {

        axios
            .get("http" + "://localhost:9292/product/getAll")
            .then(response => {
                console.log("Products:", response.data);
                setProducts(response.data);
            })
            .catch(error => {
                console.error("Product Error:", error);
            });

    }, []);

    // ==========================================
    // ADD TO CART
    // ==========================================
    const handleAddToCart = async (product) => {

        console.log("Add to Cart clicked");
        console.log("Selected Product:", product);

        // Get logged-in user
        const storedUser = localStorage.getItem("user");

        console.log("Stored User:", storedUser);

        // ==========================================
        // USER NOT LOGGED IN
        // ==========================================
        if (!storedUser) {
            alert("Please login first!");
            return;
        }

        try {

            const user = JSON.parse(storedUser);

            console.log("Logged-in User:", user);

            // Check userId
            if (!user.userId) {
                alert("Please login again!");
                return;
            }

            // ==========================================
            // ADD PRODUCT TO CART
            // ==========================================
            const url =
                "http" + "://localhost:9294/user/add/" +
                user.userId +
                "/" +
                product.productId;

            console.log("Add to Cart URL:", url);

            const response = await axios.put(url);

            console.log("Add Cart Response:", response.data);

            alert("Product added to cart!");

        } catch (error) {

            console.error("Add to Cart Error:", error);

            console.error(
                "Backend Error:",
                error.response?.data
            );

            alert(
                error.response?.data ||
                "Failed to add product to cart"
            );
        }
    };

    // ==========================================
    // BUY NOW
    // ==========================================
    const handleBuyNow = (product) => {

        console.log("Buy Now clicked");
        console.log("Selected Product:", product);

        // Get logged-in user
        const storedUser = localStorage.getItem("user");

        console.log("Stored User:", storedUser);

        // ==========================================
        // USER NOT LOGGED IN
        // ==========================================
        if (!storedUser) {
            alert("Please login first!");
            return;
        }

        try {

            const user = JSON.parse(storedUser);

            console.log("Logged-in User:", user);

            // Check userId
            if (!user.userId) {
                alert("Please login again!");
                return;
            }

            // ==========================================
            // SAVE SELECTED PRODUCT
            // ==========================================
            localStorage.setItem(
                "buyNowProduct",
                JSON.stringify(product)
            );

            // ==========================================
            // GO TO CHECKOUT
            // ==========================================
            navigate("/checkout");

        } catch (error) {

            console.error("User parsing error:", error);

            // Remove invalid user
            localStorage.removeItem("user");

            alert("Please login again!");
        }
    };

    // ==========================================
    // DISPLAY PRODUCTS
    // ==========================================
    return (

        <div className="row row-cols-2 row-cols-md-4 g-2">

            {products.map((pro, index) => (

                <div
                    className="col"
                    key={pro.productId || index}
                >

                    <div
                        className="card"
                        style={{
                            width: '20rem',
                            height: '25rem',
                            padding: '10px',
                            margin: '10px'
                        }}
                    >

                        {/* PRODUCT IMAGE */}

                        {pro.productImages &&
                            pro.productImages.length > 0 && (

                                <img
                                    src={
                                        "data:image/jpeg;base64," +
                                        pro.productImages[0].imageData
                                    }
                                    height={150}
                                    alt={pro.productName}
                                />

                            )}

                        <div className="card-body">

                            {/* PRODUCT NAME */}

                            <h5 className="card-title">
                                {pro.productName}
                            </h5>

                            {/* DESCRIPTION */}

                            <p className="card-text">
                                {pro.description}
                            </p>

                            {/* PRICE */}

                            <p>
                                <strong>
                                    Price: ₹{pro.price}
                                </strong>
                            </p>

                            {/* BUTTONS */}

                            <button
                                type="button"
                                className="btn btn-success me-2"
                                onClick={() =>
                                    handleAddToCart(pro)
                                }
                            >
                                Add to Cart
                            </button>

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() =>
                                    handleBuyNow(pro)
                                }
                            >
                                Buy Now
                            </button>

                        </div>

                    </div>

                </div>

            ))}

        </div>
    );
}

export default Home;

