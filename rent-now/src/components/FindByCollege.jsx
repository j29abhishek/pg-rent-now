import React, { useRef, useState, useEffect } from "react";
import CollegeCard from "./CollegeCard";
import SeeAll from "./SeeAll";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeftLong, faArrowRightLong } from "@fortawesome/free-solid-svg-icons";
import bitImg from '../assets/bit.png';
import udayclg from '../assets/udayclg.avif'
import scienceclg from '../assets/science-clg.avif'
import shankaracharyaClg from '../assets/shankarachary.jpeg'
import hemchandClg from '../assets/hemchandClg.png'
import mahilaClg from '../assets/mahilaClg.jpg'
import rungtaClg from '../assets/rungtaClg.jpg'

const FindByCollege = () => {
  const scrollRef = useRef(null);
  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const checkScrollPosition = () => {
    const container = scrollRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;

    setIsAtStart(scrollLeft === 0);
    setIsAtEnd(scrollLeft + clientWidth >= scrollWidth - 1); // small buffer for accuracy
  };

  const scroll = (direction) => {
    const container = scrollRef.current;
    const scrollAmount = container.offsetWidth;

    if (direction === "right") {
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    } else {
      container.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    container.addEventListener("scroll", checkScrollPosition);
    checkScrollPosition(); // initial state

    return () => container.removeEventListener("scroll", checkScrollPosition);
  }, []);

  return (
    <div className="find-by-college">
      <div className="heading">
        <h2>Find Near Colleges</h2>
      </div>

      <div className={`fbc-wrapper ${!isAtStart ? "show-left-fade" : ""}`}>
        {!isAtStart && (
          <button className="arrow left" onClick={() => scroll("left")}>
            <FontAwesomeIcon icon={faArrowLeftLong} className="f-30" />
          </button>
        )}
        <div className="fbc-links" ref={scrollRef}>
          <CollegeCard college="BIT DURG" location="Durg" img={bitImg}/>
          <CollegeCard college="Uday Politechnic College" location="Durg" img={udayclg} />
          <CollegeCard college="Govt. Science Collage" location="Durg" img={scienceclg} />
          <CollegeCard college="Shri Shankaracharya Mahavidyalaya" location="Bhilai" img={shankaracharyaClg} />
          <CollegeCard college="Hemchand Yadav Vishwavidyalaya" location="Durg" img={hemchandClg}/>
          <CollegeCard college="Bhilai Mahila Mahavidyalaya" location="Bhilai" img={mahilaClg} />
          <CollegeCard college="Rungta College of Science and Technology" location="Kohka,Bhilai" img={rungtaClg}/>
          <SeeAll />
        </div>
        {!isAtEnd && (
          <button className="arrow right" onClick={() => scroll("right")}>
            <FontAwesomeIcon icon={faArrowRightLong} className="f-30" />
          </button>
        )}
      </div>
    </div>
  );
};

export default FindByCollege;
