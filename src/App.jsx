import { useReducer } from "react";
import "./App.css";

const initialState = {
  balance: 0,
  isActive: true,
  loan: 0,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "account":
      return { ...state, balance: 500, isActive: !state.isActive };

    case "deposit":
      return { ...state, balance: state.balance + action.payload };
    case "widthdraw":
      return { ...state, balance: state.balance - action.payload };
    case "loan":
      if (state.loan > 0) return state;
      return {
        ...state,
        loan: action.payload,
        balance: state.balance + action.payload,
      };

    case "payloan":
      return { ...state, loan: 0, balance: state.balance - state.loan };
    case "close":
      if (state.balance !== 0) return state;
      return { ...state, balance: 0, loan: 0, isActive: !state.isActive };
    default:
      throw new Error("Unknown");
  }
};

const App = () => {
  const [{ balance, isActive, loan }, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div>
      <div className="App">
        <h1>useReducer Bank Account</h1>
        <p>Balance: {balance}</p>
        <p>Loan: {loan}</p>

        <p>
          <button
            onClick={() => dispatch({ type: "account" })}
            disabled={!isActive}
          >
            Open account
          </button>
        </p>
        <p>
          <button
            onClick={() => {
              dispatch({ type: "deposit", payload: 150 });
            }}
            disabled={isActive}
          >
            Deposit 150
          </button>
        </p>
        <p>
          <button
            onClick={() => {
              dispatch({ type: "widthdraw", payload: 50 });
            }}
            disabled={isActive}
          >
            Withdraw 50
          </button>
        </p>
        <p>
          <button
            onClick={() => {
              dispatch({ type: "loan", payload: 5000 });
            }}
            disabled={isActive}
          >
            Request a loan of 5000
          </button>
        </p>
        <p>
          <button
            onClick={() => {
              dispatch({ type: "payloan" });
            }}
            disabled={isActive}
          >
            Pay loan
          </button>
        </p>
        <p>
          <button
            onClick={() => {
              dispatch({ type: "close" });
            }}
            disabled={isActive}
          >
            Close account
          </button>
        </p>
      </div>
    </div>
  );
};

export default App;
