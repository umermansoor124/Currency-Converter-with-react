// ager loop use ker na tu keys ka deyen rakhna zaruri hai 
import { useId } from 'react';
function InputBox({
    label, amount, onAmountChange, onCurrencyChange, currencyOptions = [], SelectCurrency = "usd",
    amountDisable = false, currencyDisable = false, classname = ""
}) {
    const amountInputid = useId()
    return (
        <>
            <div className={`bg-white p-3 rounded-lg text-sm flex ${classname}`}>
                <div className="w-1/2">
                    <label htmlFor={amountInputid} className="text-black/40 mb-2 inline-block">{label}</label>
                    <input type="number"
                        id={amountInputid}
                        className="outline-none w-full bg-transparent py-1.5"
                        placeholder="Amount"
                        disabled={amountDisable}
                        value={amount}
                        onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                    />
                </div>
                <div className="w-1/2 flex flex-wrap justify-end text-right">
                    <p className="text-black/40 mb-2 w-full">Currency Type</p>
                    <select name="" id=""
                        value={SelectCurrency}
                        onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                        disabled={currencyDisable}
                        className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none">
                        {
                            currencyOptions.map((currency) => (
                                <option key={currency} value={currency}>
                                    {currency.toUpperCase()}
                                </option>
                            ))
                        }
                    </select>
                </div>
            </div>
        </>
    );
}

export default InputBox;