import React, { useId } from 'react';
//useid optimisation h taki perfomance or achci ho har kisi ko unique id deta h jisse accesibility attribute milta h
//jisse label or input ko aapas me bind kiya ja sake or react turant chnage values kare 
function InputBox({
    label,
    am,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = "",
}) {
    const amountInputId = useId();//to generte unique id to every input
//important is that keys ki id generate karne ke liye ise use mat kro 
    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
            <div className="w-1/2">
                <label htmlFor={amountInputId} className="text-black/40 mb-2 inline-block">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    disabled={amountDisable}
                    value={am}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value={selectCurrency}
                    onChange={(e)=> onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                > 
                   
                     {currencyOptions.map((currency)=> (//performance ke liye jab bhi loop use kro key to pass kro hi kro
                        <option key={currency} value={currency}>
                            {currency}
                        </option>
                     ))}
                </select>
            </div>
        </div>
    );
}

export default InputBox;