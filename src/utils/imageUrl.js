export const getImageUrl = (image) => {
  if (!image) return "/placeholder.png";
  if (image.startsWith("http")) return image;
  return `http://localhost:3130/${image.replace(/^\/+/, "")}`;
};
