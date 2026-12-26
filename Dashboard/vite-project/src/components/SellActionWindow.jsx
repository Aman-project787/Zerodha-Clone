import React, { useContext, useState } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const SellActionWindow = ({ uid }) => {
  const { closeSellWindow } = useContext(GeneralContext);

  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSellClick = async () => {
    const qty = Number(stockQuantity);
    const price = Number(stockPrice);

    // Validate input
    if (
      typeof uid !== "string" ||
      !uid.trim() ||
      stockQuantity === "" ||
      stockPrice === "" ||
      !Number.isInteger(qty) ||
      qty <= 0 ||
      !Number.isFinite(price) ||
      price <= 0
    ) {
      setErrorMessage("Please enter valid stock, quantity and price.");
      return;
    }

    if (submitting) return;

    try {
      setSubmitting(true);
      setErrorMessage("");

      const orderData = {
        name: uid.trim(),
        qty: qty,
        price: price,
        mode: "SELL",
      };

      console.log("Sending Sell Order:", orderData);

      const response = await axios.post(
        "http://localhost:3002/sellOrder",
        orderData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      console.log("✅ Sell Order Saved:", response.data);

      // Close only after successful order
      closeSellWindow();

    } catch (error) {
      console.error(
        "❌ Sell Order Error:",
        error.response?.data || error.message
      );

      setErrorMessage(
        error.response?.data?.message ||
        "Unable to place sell order. Please try again."
      );

    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="container" id="sell-window" draggable="true">

      <div className="regular-order">
        <div className="inputs">

          <fieldset>
            <legend>Qty.</legend>

            <input
              type="number"
              name="qty"
              id="qty"
              min="1"
              step="1"
              value={stockQuantity}
              onChange={(e) =>
                setStockQuantity(e.target.value)
              }
            />
          </fieldset>

          <fieldset>
            <legend>Price</legend>

            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              min="0.05"
              value={stockPrice}
              onChange={(e) =>
                setStockPrice(e.target.value)
              }
            />
          </fieldset>

        </div>
      </div>

      {errorMessage && (
        <p role="alert" style={{ color: "red", padding: "10px" }}>
          {errorMessage}
        </p>
      )}

      <div className="buttons">

        <span>
          Order value ₹{(
            Number(stockQuantity) * Number(stockPrice) || 0
          ).toFixed(2)}
        </span>

        <div>
          <button
            type="button"
            className="btn btn-blue"
            onClick={handleSellClick}
            disabled={submitting}
          >
            {submitting ? "Selling..." : "Sell"}
          </button>

          <button
            type="button"
            className="btn btn-grey"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

export default SellActionWindow;