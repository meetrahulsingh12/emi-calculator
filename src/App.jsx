import { useState } from "react";
import "./App.css";

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [rateUnit, setRateUnit] = useState("yearly"); // "yearly" ya "monthly"
  const [tenure, setTenure] = useState("5");
  const [unit, setUnit] = useState("years"); // "years" ya "months"
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [amountError, setAmountError] = useState("");

  function handleCalculate(e) {
    e.preventDefault();

    const P = Number(amount);
    const rateVal = Number(rate);
    const tenureVal = Number(tenure);

    if (P <= 0 || rateVal < 0 || tenureVal <= 0 || amount === "" || rate === "" || tenure === "") {
      setError("Please enter the empty field.");
      setResult(null);
      return;
    }

    const r = rateUnit === "yearly" ? rateVal / 12 / 100 : rateVal / 100; //
    const n = unit === "years" ? tenureVal * 12 : tenureVal;
    const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);  //standard emi formula
    const totalPayment = emi * n;
    const totalInterest = totalPayment - P;

    setError(""); // removes old errors 
    setResult({ emi, principal: P, totalInterest, totalPayment });
  }

  const format = (num) => "₹" + Math.round(num).toLocaleString("en-IN"); //change in indian currency and with rupee symbol

  return (
    <div className="page">
      <form className="box" onSubmit={handleCalculate}>
        <h2>Loan EMI Calculator</h2>

        <div className="row-label">
          <label>Loan Amount (₹)</label>
        </div>  
       
         <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Please enter Loan Amount"
        />
       


        {/* Interest Rate + Yearly/Monthly Toggle Button */}
        <div className="row-label">
          <label>Interest Rate ({rateUnit === "yearly" ? "% p.y." : "% p.m."})</label>
          <div className="toggle">
            <button
              type="button"
              
              className={rateUnit === "yearly" ? "active" : ""}
              onClick={() => setRateUnit("yearly")}
            >
              Yearly
            </button>
            <button
              type="button"
              className={rateUnit === "monthly" ? "active" : ""}
              onClick={() => setRateUnit("monthly")}
            >
              Monthly
            </button>
          </div>
        </div>
        <input
          type="number"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
          placeholder="Please enter Interest Rate"
        />

        {/* Tenure + Years/Months Toggle Button */}
        <div className="row-label">
          <label>Tenure ({unit === "years" ? "Years" : "Months"})</label>
          <div className="toggle">
            <button
              type="button"
              placeholder="Tanure"
              className={unit === "years" ? "active" : ""}
              onClick={() => setUnit("years")}
            >
              Years
            </button>
            <button
              type="button"
              className={unit === "months" ? "active" : ""}
              onClick={() => setUnit("months")}
            >
              Months
            </button>
          </div>
        </div>
        <input
          type="number"
          value={tenure}
          onChange={(e) => setTenure(e.target.value)}
          placeholder="Please enter tanure"
        />

        <button type="submit" className="calc-btn">
          Calculate EMI
        </button>

        {error && <p className="error">{error}</p>}

        {result && (
          <div className="result">
            <p className="main-emi">
              <span>Monthly EMI</span> 
              <strong>{format(result.emi)}</strong>
            </p>
            <p>
              <span>Principal Amount</span>
              <strong>{format(result.principal)}</strong>
            </p>
            <p>
              <span>Total Interest</span>
              <strong>{format(result.totalInterest)}</strong>
            </p>
            <p className="total-row">
              <span>Total Payment</span>
              <strong>{format(result.totalPayment)}</strong>
            </p>
          </div>
        )}
      </form>
    </div>
  );
}