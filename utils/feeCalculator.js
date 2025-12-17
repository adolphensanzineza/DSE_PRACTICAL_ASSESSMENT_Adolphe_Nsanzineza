function calculateFee(entryTime, exitTime) {
  const entry = new Date(entryTime);
  const exit = new Date(exitTime);
  const diffMs = exit - entry;
  const diffHours = diffMs / (1000 * 60 * 60);

  // Ceiling the hours (partial hours count as full)
  const totalHours = Math.ceil(diffHours);

  let fee;
  if (totalHours <= 1) {
    fee = 1500;
  } else {
    fee = 1500 + (totalHours - 1) * 1000;
  }

  return { totalHours, fee };
}

export { calculateFee };
