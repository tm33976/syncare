export const calculateAverage = (data, key) => {
  const values = data.map((d) => d[key] || 0);
  if (!values.length) return 0;
  return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
};
