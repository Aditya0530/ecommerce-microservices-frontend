// import axios from 'axios';
// import React, { useEffect, useState } from 'react';

// function Viewproduct() {
//   const [product, setProduct] = useState([]);

//   function getData() {
//     axios.get("http://localhost:9292/product/getAll")
//       .then(res => setProduct(res.data))
//       .catch(err => console.error(err));
//   }

//   useEffect(() => {
//     getData();
//   }, []);

//   return (
//     <div className="container my-4">
//       <h2 className="mb-4 text-center">View Product</h2>

//       <div className="table-responsive">
//         <table className="table table-bordered table-striped align-middle">
//           <thead className="table-light text-center">
//             <tr>
//               <th>Product ID</th>
//               <th>Product Name</th>
//               <th>Brand</th>
//               <th>Category</th>
//               <th>Price</th>
//             </tr>
//           </thead>

//           <tbody>
//             {product.map(e => (
//               <tr key={e.productId}>
//                 <td>{e.productId}</td>
//                 <td>{e.productName}</td>
//                 <td>{e.brand}</td>
//                 <td>{e.category}</td>
//                 <td>{e.price}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default Viewproduct;

import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Viewproduct() {

    const [product, setProduct] = useState([]);

    const navigate = useNavigate();

    // ==========================================
    // GET ALL PRODUCTS
    // ==========================================

    function getData() {

        axios
            .get("http://localhost:9292/product/getAll")
            .then(res => {
                console.log("Products:", res.data);
                setProduct(res.data);
            })
            .catch(err => {
                console.error("Product Error:", err);
            });
    }

    // ==========================================
    // LOAD PRODUCTS
    // ==========================================

    useEffect(() => {
        getData();
    }, []);

    // ==========================================
    // BUY NOW
    // ==========================================

    function handleBuyNow(product) {

        // Check logged-in user
        const storedUser = localStorage.getItem("user");

        if (!storedUser) {
            alert("Please login first!");
            return;
        }

        // Save selected product
        localStorage.setItem(
            "buyNowProduct",
            JSON.stringify(product)
        );

        // Go to checkout page
        navigate("/checkout");
    }

    // ==========================================
    // DISPLAY PRODUCTS
    // ==========================================

    return (

        <div className="container my-4">

            <h2 className="mb-4 text-center">
                View Product
            </h2>

            <div className="table-responsive">

                <table className="table table-bordered table-striped align-middle">

                    <thead className="table-light text-center">

                        <tr>

                            <th>Product ID</th>

                            <th>Image</th>

                            <th>Product Name</th>

                            <th>Brand</th>

                            <th>Category</th>

                            <th>Price</th>

                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {product.map(e => (

                            <tr
                                key={e.productId}
                                className="text-center"
                            >

                                {/* PRODUCT ID */}

                                <td>
                                    {e.productId}
                                </td>

                                {/* PRODUCT IMAGE */}

                                <td>

                                    {e.image ? (

                                        <img
                                            src={
                                                "data:image/jpeg;base64," +
                                                e.image
                                            }
                                            alt={e.productName}
                                            width="80"
                                            height="80"
                                            style={{
                                                objectFit: "contain"
                                            }}
                                        />

                                    ) : e.productImages &&
                                      e.productImages.length > 0 ? (

                                        <img
                                            src={
                                                "data:image/jpeg;base64," +
                                                e.productImages[0].imageData
                                            }
                                            alt={e.productName}
                                            width="80"
                                            height="80"
                                            style={{
                                                objectFit: "contain"
                                            }}
                                        />

                                    ) : (

                                        <span>
                                            No Image
                                        </span>

                                    )}

                                </td>

                                {/* PRODUCT NAME */}

                                <td>
                                    {e.productName}
                                </td>

                                {/* BRAND */}

                                <td>
                                    {e.brand}
                                </td>

                                {/* CATEGORY */}

                                <td>
                                    {e.category}
                                </td>

                                {/* PRICE */}

                                <td>
                                    ₹{e.price}
                                </td>

                                {/* BUY NOW */}

                                <td>

                                    <button
                                        className="btn btn-primary"
                                        onClick={() =>
                                            handleBuyNow(e)
                                        }
                                    >
                                        Buy Now
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Viewproduct;