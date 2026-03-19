export const formatAge = (totalDays: number): string => {
  const years = Math.floor(totalDays / 365);
  const remainingDays = totalDays % 365;
  const months = Math.floor(remainingDays / 30);
  const weeks = Math.floor((remainingDays % 30) / 7);

  if (years < 6) {
    if (years === 0) {
      return `${months} 個月`;
    }
    return `${years} 歲 ${months} 個月`;
  } else {
    if (months === 0 && weeks === 0) {
      return `${years} 歲`;
    }
    if (weeks === 0) {
      return `${years} 歲 ${months} 個月`;
    }
    return `${years} 歲 ${months} 個月 ${weeks} 週`;
  }
};

export const getDetailedAge = (totalDays: number): string => {
  const remainingDays = totalDays % 365;
  const days = remainingDays % 30;

  return `${days} 天`;
};
