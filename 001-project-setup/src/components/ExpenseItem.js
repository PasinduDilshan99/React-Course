import React from "react";
import "./ExpenseItem.css";
import ExpenseDate from "./ExpenseDate";
import Card from "./Card";

const ExpenseItem = ({ date, description, price }) => {
  return (
    <Card className="expense-item">
      <ExpenseDate date={date} />
      <div className="expense-item__description">
        <h2>{description}</h2>
        <div className="expense-item__price">${price}</div>
      </div>
    </Card>
  );
};

export default ExpenseItem;
