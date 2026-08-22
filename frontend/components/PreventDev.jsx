"use client";

import { useEffect } from "react";

const PreventDev = () => {
    useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;

    const preventDev = (e) => {
      if (e.type === "contextmenu") {
        e.preventDefault();
      }

      if (
        e.key === "F12" ||
        (e.ctrlKey &&
          e.shiftKey &&
          ["I", "J", "C"].includes(e.key.toUpperCase()))
      ) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", preventDev);
    document.addEventListener("keydown", preventDev);

    return () => {
      document.removeEventListener("contextmenu", preventDev);
      document.removeEventListener("keydown", preventDev);
    };
  }, []);

  return null;
}

export default PreventDev
