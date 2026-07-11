import React from "react";

const CustomerSummaryTable = ({ customers, totalCustomers, onViewAll }) => {
  return (
    <section className="table-card">
      <div className="table-header">
        <h2>Customer Subscription Summary</h2>

        <button onClick={onViewAll}>View All ({totalCustomers})</button>
      </div>

      <table className="customer-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Total</th>
            <th>Pending</th>
            <th>Renewed</th>
            <th>Expiring Soon</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr key={customer.customerId}>
              <td>{customer.customerName}</td>

              <td>{customer.totalSubscriptions}</td>

              <td>{customer.pending}</td>

              <td>{customer.renewed}</td>

              <td>{customer.expiringSoon}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};

export default CustomerSummaryTable;
