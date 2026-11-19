// // app/components/global-components/AOSInitializer.js
// "use client";

// import { useEffect } from "react";
// import AOS from "aos";
// import "aos/dist/aos.css";

// const AOSInitializer = () => {
//   useEffect(() => {
//     AOS.init({
//       duration: 800,
//       offset: 0,
//       once: false,
//       mirror: true,
//     });

//     const timeout = setTimeout(() => {
//       AOS.refresh();
//     }, 300);

//     const observer = new MutationObserver(() => {
//       AOS.refreshHard();
//     });

//     observer.observe(document.body, {
//       childList: true,
//       subtree: true,
//     });

//     return () => {
//       clearTimeout(timeout);
//       observer.disconnect();
//     };
//   }, []);

//   return null;
// };

// export default AOSInitializer;
// app/components/global-components/AOSInitializer.js
"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const AOSInitializer = () => {
  useEffect(() => {
    // 1. Start AOS (same settings as before)
    AOS.init({
      duration: 800,
      offset: 0,
      once: false,
      mirror: true,
    });

    // 2. Refresh once shortly after start (same as before)
    const timeout = setTimeout(() => {
      AOS.refresh();
    }, 300);

    // 3. Refresh once more when the whole page (images, sections) has loaded
    const handleLoad = () => AOS.refresh();
    if (document.readyState === "complete") {
      AOS.refresh();
    } else {
      window.addEventListener("load", handleLoad);
    }

    return () => {
      clearTimeout(timeout);
      window.removeEventListener("load", handleLoad);
    };
  }, []);

  return null;
};

export default AOSInitializer;
