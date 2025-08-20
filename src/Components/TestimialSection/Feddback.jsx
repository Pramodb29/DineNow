import React from "react";
import Slider from "react-slick";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import "./Feedback.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
    {
      img: "https://randomuser.me/api/portraits/women/44.jpg",
      feedback: "The food was delivered hot, fresh, and exactly on time. I was surprised at how quickly it arrived without compromising the taste or quality. This is the kind of service that makes me want to order again and again.",
      rating: 5,
      name: "Ananya Sharma"
    },
    {
      img: "https://randomuser.me/api/portraits/men/35.jpg",
      feedback: "Super quick delivery and perfect packaging. The meal tasted just like it would in a restaurant, even after traveling to my home. I appreciate the care taken to maintain quality. Definitely ordering again for my next meal cravings.",
      rating: 4,
      name: "Rahul Mehta"
    },
    {
      img: "https://randomuser.me/api/portraits/women/68.jpg",
      feedback: "The app is extremely easy to navigate, and ordering food takes less than a minute. My meals always arrive on time, hot, and well-packed. It’s made my life so much easier, especially on busy work-from-home days.",
      rating: 5,
      name: "Priya Nair"
    },
    {
      img: "https://randomuser.me/api/portraits/men/22.jpg",
      feedback: "Affordable prices, great taste, and large portions make this my go-to food delivery service. I’ve ordered late at night, and the service remains just as fast and reliable. Perfect for satisfying unexpected hunger pangs without breaking the bank.",
      rating: 4,
      name: "Karan Verma"
    },
    {
      img: "https://randomuser.me/api/portraits/women/50.jpg",
      feedback: "The variety of restaurants available here is impressive. From street food to gourmet meals, I can find something for every mood. I’ve never been disappointed, and the convenience makes me recommend it to all my friends and family.",
      rating: 5,
      name: "Simran Kapoor"
    },
    {
      img: "https://randomuser.me/api/portraits/men/41.jpg",
      feedback: "The delivery personnel are always polite and professional, making the experience pleasant from start to finish. The food arrives just the way I like it—hot, fresh, and neatly packed—every single time I place an order through the app.",
      rating: 5,
      name: "Arjun Rao"
    },
    {
      img: "https://randomuser.me/api/portraits/women/12.jpg",
      feedback: "I absolutely love the discounts and offers available here. Not only do I get to enjoy delicious meals, but I also save a good amount of money. It’s the perfect combination of taste, convenience, and value for money.",
      rating: 4,
      name: "Neha Joshi"
    },
    {
      img: "https://randomuser.me/api/portraits/men/53.jpg",
      feedback: "The order tracking system is incredibly accurate and reassuring. I can see exactly where my delivery is and when it will arrive. It makes the whole process smooth and stress-free, especially when I’m hosting friends at home.",
      rating: 5,
      name: "Vikram Singh"
    }
  ];
  

const Feedback = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div className="testimonial-section"  id="explore-testimonial">
      <h1 className="testimonial-title">TESTIMONIALS</h1>
      <h2 className="testimonial-subtitle">What Our Customer Say</h2>

      <Slider {...settings}>
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            <div className="testimonial-card-top">
              <div className="testimonial-image">
                <img src={t.img} alt={t.name} />
              </div>
            </div>
            <div className="testimonial-card-bottom">
              <FaQuoteLeft className="quote-icon left" />
              <p className="testimonial-feedback">{t.feedback}</p> 
              <FaQuoteRight className="quote-icon right" />
             
              <div className="testimonial-rating">
                {"★".repeat(t.rating) + "☆".repeat(5 - t.rating)}
              </div>
              <h4 className="testimonial-name">{t.name}</h4>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Feedback;
