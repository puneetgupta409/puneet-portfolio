import "./ScrollToTop.css";

import { useEffect, useState } from "react";

import { ChevronUp } from "lucide-react";

export default function ScrollToTop() {

  const [visible, setVisible] = useState(false);

  useEffect(() => {

    const toggleVisibility = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility);

    return () =>
      window.removeEventListener("scroll", toggleVisibility);

  }, []);

  const scrollToTop = () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  return (

    <button
      className={`scroll-top ${
        visible ? "scroll-top--show" : ""
      }`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >

      <ChevronUp size={22} />

    </button>

  );

}