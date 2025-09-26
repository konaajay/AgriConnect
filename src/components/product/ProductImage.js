// import React, { useMemo } from "react";

// const ProductImage = ({ src, alt, className, style }) => {
//   // Memoize URL so it only recalculates if src changes
//   const imageUrl = useMemo(() => {
//     if (!src) return "/placeholder.png";
//     return src.startsWith("http")
//       ? src
//       : `http://localhost:3130/${src.replace(/^\/+/, "")}`;
//   }, [src]);

//   return (
//     <img
//       src={imageUrl}
//       alt={alt || "Product"}
//       className={className}
//       style={style}
//       onError={(e) => {
//         e.target.onerror = null;
//         e.target.src = "/placeholder.png";
//       }}
//     />
//   );
// };

// export default ProductImage;
import React, { useMemo, useState } from "react";

const ProductImage = ({ src, alt, className, style }) => {
  // Compute the full URL once
  const imageUrl = useMemo(() => {
    if (!src) return "/placeholder.png";
    return src.startsWith("http")
      ? src
      : `http://localhost:3130/images/${src.replace(/^\/+/, "")}`;
  }, [src]);

  // State for the actual image being displayed
  const [imgSrc, setImgSrc] = useState(imageUrl);

  return (
    <img
      src={imgSrc}
      alt={alt || "Product"}
      className={className}
      style={style}
      onError={() => setImgSrc("/placeholder.png")} // fallback only once
    />
  );
};

export default ProductImage;
