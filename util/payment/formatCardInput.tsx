export const formatCardNumber = (value: any) => {
  const digits = value.replace(/\D/g, "");
  return digits.replace(/(.{4})/g, "$1 ").trim();
};

export const formatExpiryDate = (value: any) => {
  const digits = value.replace(/\D/g, "");

  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}`;
};
