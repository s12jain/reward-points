// Calculate reward points based on purchase amount
export const calculatePoints = (amount) => {
    let points = 0;
    if (amount > 100) {
      points += (amount - 100) * 2 + 50; // 2 points over 100 + 1 point between 50-100
    } else if (amount > 50) {
      points += amount - 50;
    }
    return points;
  };
  
  // Aggregate rewards per customer and month
  export const calculateRewardsPerCustomer = (transactions) => {
    const rewards = {};
  
    transactions.forEach(({ customer, amount, date }) => {
      const month = new Date(date).toLocaleString("default", { month: "short" });
      const points = calculatePoints(amount);
  
      if (!rewards[customer]) {
        rewards[customer] = { months: {}, total: 0 };
      }
  
      if (!rewards[customer].months[month]) {
        rewards[customer].months[month] = 0;
      }
  
      rewards[customer].months[month] += points;
      rewards[customer].total += points;
    });
  
    return rewards;
  };
  