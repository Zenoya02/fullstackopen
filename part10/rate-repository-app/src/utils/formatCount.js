// counts of 1000 or more are shown in thousands with one decimal, e.g. 8439 -> 8.4k
const formatCount = (count) => {
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}k`;
  }

  return String(count);
};

export default formatCount;
