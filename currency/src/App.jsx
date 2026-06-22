import React, { useState } from 'react'  
import { InputBox } from './components'
import usecurr from './hook/usecurr'

function App() { 
  const [am, setam] = useState(0);
  const [from, setfrom] = useState("inr");
  const [to, setto] = useState("usd");
  const [conam, setconam] = useState(0);

  const currinfo = usecurr(from);
  const a = Object.keys(currinfo);

  const swap = () => {
    setfrom(to);
    setto(from);
    setconam(am);
    setam(conam);
  };

  const convert = () => {
    setconam(am * currinfo[to]);
  };

  // BackgroundImage variable from your screen
  const BackgroundImage = "https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('${BackgroundImage}')`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                am={am}
                currencyOptions={a}
                onCurrencyChange={(currency) => setfrom(currency)}
                selectCurrency={from} 
                onAmountChange={(am) => setam(am)}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                am={conam}
                currencyOptions={a}
                onCurrencyChange={(currency) => setto(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;