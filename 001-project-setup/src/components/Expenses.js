import React from "react";
import ExpenseItem from "./ExpenseItem";
import "./Expenses.css";
import Card from "./Card";

const Expenses = () => {
  const data = [
    {
      id: 1,
      date: new Date(2025, 1, 1),
      description: "desc 1",
      price: 12.25,
    },
    {
      id: 2,
      date: new Date(2025, 2, 1),
      description: "desc 2",
      price: 15.35,
    },
    {
      id: 3,
      date: new Date(2025, 3, 1),
      description: "desc 3",
      price: 18.45,
    },
  ];
  return (
    <Card className="expenses">
      {data.map((item) => (
        <ExpenseItem
          key={item.id}
          date={item.date}
          description={item.description}
          price={item.price}
        />
      ))}
    </Card>
  );
};

export default Expenses;
