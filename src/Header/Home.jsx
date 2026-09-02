// import axios from 'axios';
// import React, { useEffect, useState } from 'react'
// import { useForm } from 'react-hook-form';

// function Home() {

//     const{register,handleSubmit,reset,setValue,formState:{errors}} =useForm();
//   const [products, setProducts] = useState([]);

//     function getData(){
//         axios.get(`http://localhost:9292/product/getAll`)
//           .then(response => setProducts(response.data));
//       }

//       useEffect(()=>getData,[])

//   return (
// //     <div>
// //              <table className='table table-hover'  style={{margin:'auto', textAlign:'center',marginTop:'50px'}}>

// //         <tbody>

// //           {products.map(products => (
// //             <tr key={products.productId}>
// //               <td>{products.productId}</td>
// //               <td>{products.productName}</td>
// //               <td>{products.description}</td>
// //               <td>{products.brand}</td>
// //               <td>{products.category}</td>
// //               <td><img src={'data:image/jpeg;base64,' + products.productImages[0].imageData} height={50} width={50} /></td>

// //               {/* <td>{products.productImages.imageData}</td> */}


// //         </tr>
// //         ))}

// //         </tbody>
// // </table>
// //  <div style={{display:'flex'}}>
//      <div className="row row-cols-2 row-cols-md-4 g-2">

// {
//     products.map((pro,index)=>

//         <div className="col">
//         <div className="card" style={{width: "20rem", height:"22rem", padding:'10px', margin:'10px'}}>
// <img src={'data:image/jpeg;base64,' + pro.productImages[0].imageData} height={150} />
//   <div className="card-body">
//     <h5 className="card-title">{pro.productName}</h5>
//     <p className="card-text">{pro.description}</p>
//     <a  href="#"  className="btn btn-primary"
//         onClick={() => alert('Please login first!')}
//     >Buy Now </a>


//    </div>
// </div>
// </div>
//     )
// }

// </div>  
// )
// }

// export default Home

// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import { useNavigate } from 'react-router-dom';

// function Home() {

//     const {
//         register,
//         handleSubmit,
//         reset,
//         setValue,
//         formState: { errors }
//     } = useForm();

//     const [products, setProducts] = useState([]);


//     // ==========================================
//     // GET ALL PRODUCTS
//     // ==========================================

//     function getData() {

//         axios
//             .get('http://localhost:9292/product/getAll')
//             .then(response => {

//                 console.log("Products:", response.data);

//                 setProducts(response.data);

//             })
//             .catch(error => {

//                 console.error("Product Error:", error);

//             });

//     }


//     useEffect(() => {

//         getData();

//     }, []);
//     const navigate = useNavigate();

//     // ==========================================
//     // BUY NOW
//     // ONLY CHECK LOGIN
//     // ==========================================

//     const handleBuyNow = (product) => {

//         const storedUser = localStorage.getItem("user");


//         // ==========================================
//         // USER NOT LOGGED IN
//         // ==========================================

//         if (!storedUser) {

//             alert("Please login first!");

//             return;
//         }


//         // ==========================================
//         // USER LOGGED IN
//         // ==========================================

//         try {

//             const user = JSON.parse(storedUser);

//             console.log(
//                 "Logged-in user:",
//                 user
//             );

//             console.log(
//                 "Selected product:",
//                 product
//             );


//             // IMPORTANT:
//             // Do NOT call place_Order here.
//             // Do NOT call axios.patch here.
//             // Do NOT navigate here.

//         } catch (error) {

//             console.error(
//                 "User data error:",
//                 error
//             );

//             alert("Please login again!");

//         }

//     };


//     // ==========================================
//     // DISPLAY PRODUCTS
//     // ==========================================

//     return (

//         <div className="row row-cols-2 row-cols-md-4 g-2">

//             {products.map((pro, index) => (

//                 <div
//                     className="col"
//                     key={pro.productId || index}
//                 >

//                     <div
//                         className="card"
//                         style={{
//                             width: '20rem',
//                             height: '22rem',
//                             padding: '10px',
//                             margin: '10px'
//                         }}
//                     >


//                         {/* PRODUCT IMAGE */}

//                         {pro.productImages &&
//                             pro.productImages.length > 0 && (

//                                 <img
//                                     src={
//                                         'data:image/jpeg;base64,' +
//                                         pro.productImages[0].imageData
//                                     }
//                                     height={150}
//                                     alt={pro.productName}
//                                 />

//                             )}


//                         <div className="card-body">


//                             {/* PRODUCT NAME */}

//                             <h5 className="card-title">

//                                 {pro.productName}

//                             </h5>


//                             {/* DESCRIPTION */}

//                             <p className="card-text">

//                                 {pro.description}

//                             </p>


//                             {/* BUY NOW */}

//                             <button
//                                 type="button"
//                                 className="btn btn-primary"
//                                 onClick={() =>
//                                     handleBuyNow(pro)
//                                 }
//                             >

//                                 Buy Now

//                             </button>


//                         </div>

//                     </div>

//                 </div>

//             ))}

//         </div>

//     );

// }

// export default Home;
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
            .get("http://localhost:9292/product/getAll")
            .then(response => {
                console.log("Products:", response.data);
                setProducts(response.data);
            })
            .catch(error => {
                console.error("Product Error:", error);
            });

    }, []);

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

            // VERY IMPORTANT
            // Do not continue to checkout
            return;
        }

        // ==========================================
        // USER LOGGED IN
        // ==========================================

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

            return;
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
                            height: '22rem',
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
                                Price: ₹{pro.price}
                            </p>

                            {/* BUY NOW */}

                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={() => handleBuyNow(pro)}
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