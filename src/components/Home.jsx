import React, { useEffect, useState } from "react";

export default function Home() {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [exchangeRate, setExchangeRate] = useState(0);
  const [currencies, setCurrencies] = useState([]);

  useEffect(() => {
    fetch(`https://v6.exchangerate-api.com/v6/3c3df6a367d65cd29e3a0128/latest/USD`)
      .then(res => res.json())
      .then(data => {
        setCurrencies(Object.keys(data.conversion_rates));
      });
  }, []);

  useEffect(() => {
    if (fromCurrency && toCurrency) {
      fetch(`https://v6.exchangerate-api.com/v6/3c3df6a367d65cd29e3a0128/latest/${fromCurrency}`)
        .then(res => res.json())
        .then(data => {
          setExchangeRate(data.conversion_rates[toCurrency]);
        });
    }
  }, [fromCurrency, toCurrency]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Currency Converter</h2>
      
      <input 
        type="number" 
        value={amount} 
        onChange={(e) => setAmount(e.target.value)} 
      />

      <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
        {currencies.map((cur) => (
          <option key={cur} value={cur}>{cur}</option>
        ))}
      </select>

      <button onClick={() => {
        setFromCurrency(toCurrency);
        setToCurrency(fromCurrency);
      }}>Swap</button>

      <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
        {currencies.map((cur) => (
          <option key={cur} value={cur}>{cur}</option>
        ))}
      </select>

      <h3>
        {amount} {fromCurrency} = {(amount * exchangeRate).toFixed(2)} {toCurrency}
      </h3>
    </div>
  );
}
