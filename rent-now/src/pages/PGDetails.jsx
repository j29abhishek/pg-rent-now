import React, { useEffect, useState } from "react";
import Menubar from "../components/Menubar";
import Navbar from "../components/Navbar";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import ReviewSection from "../components/ReviewSection";

const PGDetails = () => {
  const { id } = useParams();
  const [userId,setUserId]=useState('');
  const [user,setUser]=useState({});
  const [pg, setPg] = useState({});
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // getting user id

  const navigate=useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    axios.get("http://localhost:2001/user-info", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }).then((res)=>{
      setUserId(res.data._id);
      setUser(res.data)
      
    })
  },[]);

  useEffect(() => {
    axios
      .get(`http://localhost:2001/getPG/${id}`)
      .then((res) => {
        setPg(res.data);
        setImages(res.data.images);
      })
      .catch((error) => {
        console.error("Failed to fetch PG:", error);
      });
  }, [id]);

  const handlePreviousImage = () => {
    if (currentIndex === 0) {
      setCurrentIndex(images.length - 1);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleNextImage = () => {
    if (currentIndex === images.length - 1) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  //Handling booking system with payment gateway

 const handleBooking = async (pgId) => {
console.log(pg.name);
  try {
    // Step 1: Create Razorpay order from backend
    const response = await axios.post("http://localhost:2001/create-order", {
      amount: pg.rent,
      pgId: pgId,
      pgName: pg.pgname,
      userId: userId,
      userName:user.username,
    });

    console.log(response)
    const { order, bookingId } = response.data;

    // Step 2: Razorpay checkout options
    const options = {
      key: "rzp_test_2L2xUrxG5RAXs1",
      amount: order.amount,
      currency: "INR",
      name: "Rent Now",
      description: `Booking for ${pg.name}`,
      order_id: order.id,
      handler: async function (response) {
        try {
          const verificationRes = await axios.post("http://localhost:2001/payment/verify", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            bookingId,
            userId: user._id,
          });

          if (verificationRes.data.success) {
            // alert("Booking confirmed!");
            navigate('/payment-successfull')
            // TODO: Navigate to success page or update UI
          } else {
            alert("Payment verification failed.");
          }
        } catch (error) {
          alert("Error verifying payment.");
          console.error(error);
        }
      },
      prefill: {
        name: user.username,
        email: user.email,
        contact: user.contact,
      },
      theme: {
        color: "#FB8C00",
      },
    };

    // Step 3: Open Razorpay checkout
    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (error) {
    alert("Error creating Razorpay order.");
    console.error(error);
  }
};

  // console.log(images);

  if (!pg) return <p>Loading PG details...</p>;

  return (
    <div className="pg-details">
      <Navbar />
      <div className="pg-card-details">
        <div className="pg-thumbnail-details">
          <div
            className="arrow-buttons previous-button"
            onClick={handlePreviousImage}
          >
            &#129144;
          </div>
          <div className="arrow-buttons next-button" onClick={handleNextImage}>
            &#129146;
          </div>

          <div className="img">
            <img
              src={`http://localhost:2001/${images[currentIndex]}`}
              alt="PG"
            />
          </div>
        </div>
        <div className="pg-details-details">
          <div className="pg-availability-status">Available</div>
          <h3 className="pg-title">{pg.pgname}</h3>
          <p className="pg-category">
            Type: <b>{pg.pgtype}</b>
          </p>
          <p className="pg-rent">Rent: ₹{pg.rent}</p>
          <p className="pg-owner">
            Owner: <b>{pg.owner}</b>
          </p>
          <p className="pg-contact">Contact: {pg.contact}</p>
          <p className="pg-address">
            Location: {pg.address}, {pg.pincode}
          </p>
          <p className="pg-address">City: {pg.city}</p>
          <p className="pg-category">Category: {pg.category}</p>
          <p className="pg-nearest-college">
            Nearest College: {pg.nearestCollege}
          </p>
          <div className="book-and-more">
            <button className="book-now" onClick={()=>handleBooking(pg._id)}>Book Now</button>
          </div>
        </div>
      </div>

      {/* rating review  */}
      <ReviewSection pgId={id} userId={userId} />
    </div>
  );
};

export default PGDetails;
