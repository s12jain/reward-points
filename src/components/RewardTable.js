import React from "react";

export default function RewardTable({ rewards }) {
  const customers = Object.keys(rewards);

  return (
    <table className="reward-table">
      <thead>
        <tr>
          <th>Customer</th>
          <th>Aug</th>
          <th>Sep</th>
          <th>Oct</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {customers.map((customer) => {
          const months = rewards[customer].months;
          return (
            <tr key={customer}>
              <td>{customer}</td>
              <td>{months.Aug || 0}</td>
              <td>{months.Sep || 0}</td>
              <td>{months.Oct || 0}</td>
              <td>{rewards[customer].total}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
