'use client' // Cho phép sử dụng các tính năng tương tác

import { useState } from 'react';

export default function Home() {
  // --- index.js ---
  // Khởi tạo State để ghi nhớ dữ liệu
  const [inputValue, setInputValue] = useState(0); // Thay thế textBox.value
  const [unit, setUnit] = useState("");            // Thay thế toFahrenheit.checked
  const [result, setResult] = useState("");         // Thay thế result.textContent

  const convert = () => {
    let temp = Number(inputValue);

    if (unit === "toFahrenheit") {
      temp = temp * 9 / 5 + 32;
      setResult(temp.toFixed(1) + "⁰F");
    } else if (unit === "toCelcius") {
      temp = (temp - 32) * (5 / 9);
      setResult(temp.toFixed(1) + "⁰C");
    } else {
      setResult("Select a unit");
    }
  };

  // --- index.html ---
  return (
    <main style={{ paddingTop: '50px' }}>
      <form>
        <h1>TEMPERATURE <br /> CONVERSION</h1>

        {/* Ô nhập số: giá trị được lưu vào inputValue khi nhập số vào */}
        <input
          type="number"
          id="textBox"
          value={inputValue}
          onChange={(e) => setInputValue(Number(e.target.value))}
        /><br />

        {/* Chọn đơn vị: Khi chọn radio, giá trị unit sẽ thay đổi */}
        <input
          type="radio"
          id="toFahrenheit"
          name="unit"
          onChange={() => setUnit("toFahrenheit")}
        />
        <label htmlFor="toFahrenheit">Celcius → Fahrenheit</label><br />

        <input
          type="radio"
          id="toCelcius"
          name="unit"
          onChange={() => setUnit("toCelcius")}
        />
        <label htmlFor="toCelcius">Fahrenheit → Celcius</label><br />

        {/* gọi hàm convert khi được click */}
        <button type="button" onClick={convert}>Submit</button>


        <p id="result">{result}</p>
      </form>
    </main>
  );
}