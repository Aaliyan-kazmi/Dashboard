import React, { useState, useEffect } from "react";
import { IoArrowUp } from "react-icons/io5";

export default function GoToTop() {
  const [isVisible, setIsVisible] = useState(false);

  const GoToBtn = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <>
      {isVisible && (
        <div className="GoToTopBtn" onClick={GoToBtn}>
          <IoArrowUp size={17} />
        </div>
      )}
    </>
  );
}
