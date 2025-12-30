export const getImageUrl = (path) => {
  // For production, assets are in the root of the dist folder
  return `./assets/${path}`;
};
//make it easy to dinamicly import imgs 