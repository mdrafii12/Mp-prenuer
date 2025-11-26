import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function useAutoPageScroll(nextPath) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const pageHeight = document.documentElement.scrollHeight;

      // If reached bottom (with 10px tolerance)
      if (scrollPosition + 10 >= pageHeight) {
        navigate(nextPath);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [nextPath, navigate]);
}
