import React, { useEffect, useState } from "react";
import { calculateRewardsPerCustomer } from "../utils/calculateRewards";
import RewardTable from "./RewardTable";
import transactionsData from "../data/transactions";

export default function CustomerRewards() {
  const [rewards, setRewards] = useState({});
  const [loading, setLoading] = useState(true);

  // Simulate async API call
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 1000)); // simulate delay
      const result = calculateRewardsPerCustomer(transactionsData);
      setRewards(result);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    <div>
      <h3>Customer Reward Points with Totals</h3>
      {loading ? <p>Loading data...</p> : <RewardTable rewards={rewards} />}
    </div>
  );
}
