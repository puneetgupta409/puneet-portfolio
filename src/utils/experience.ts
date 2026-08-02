export function getExperience() {
    // Month is 0-indexed: 6 = July
    const startDate = new Date(2017, 4, 1);
    const today = new Date();
  
    const totalMonths =
      (today.getFullYear() - startDate.getFullYear()) * 12 +
      (today.getMonth() - startDate.getMonth());
  
    const years = totalMonths / 12;
  
    // One decimal place
    return Number(years.toFixed(1));
  }