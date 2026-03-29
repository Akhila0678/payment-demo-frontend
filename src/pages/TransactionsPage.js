import React from 'react';
import TransactionList from '../components/TransactionList';
import './TransactionsPage.css';

const TransactionsPage = () => {
  return (
    <div className="transactions-page">
      <div className="page-header">
        <h1>Transaction History</h1>
        <p>View all payment transactions processed through the system</p>
      </div>
      <TransactionList />
    </div>
  );
};

export default TransactionsPage;
