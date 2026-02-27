import { InputBox } from './components'
import usecurrencyInfo from './hook/currencyconverter'
import curr from './assets/d.png'
import { useState } from 'react'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("pkr")
  const [convertedAmount, setConvertedAmount] = useState(0)
  const currencyInfo = usecurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to])
  }
return (
        <div className="relative w-full h-screen flex justify-center items-center bg-[#0a0a0a] overflow-hidden">
            
            <div className="absolute inset-0 z-0">
                <div className="absolute top-10 left-10 w-96 h-96 bg-[#2d0a4a] rounded-full filter blur-[100px] opacity-60"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0a354a] rounded-full filter blur-[100px] opacity-60"></div>
            </div>

            <div className="relative z-10 flex flex-col md:flex-row bg-[#111] backdrop-blur-xl rounded-[30px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] overflow-hidden w-[90%] max-w-5xl border border-neutral-800">
                
                <div className="w-full md:w-1/2 p-10 flex flex-col justify-center space-y-8">
                    <h2 className="text-4xl font-extrabold text-center text-neutral-200 uppercase tracking-widest drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                        Exchange
                    </h2>
                    <form
                        onSubmit={(e) => { e.preventDefault(); convert(); }}
                        className="space-y-6"
                    >
                        <div className="relative bg-[#1a1a1a] p-4 rounded-3xl shadow-[inner_0_4px_8px_rgba(0,0,0,0.6)] border border-neutral-800">
                            <InputBox
                                label="From"
                                amount={amount}
                                currencyOptions={options}
                                onCurrencyChange={(currency) => setFrom(currency)}
                                SelectCurrency={from}
                                onAmountChange={(amount) => setAmount(amount)}
                            />
                            
                            <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 top-full z-20">
                                <button
                                    type="button"
                                    onClick={swap}
                                    className="bg-neutral-900 border-4 border-neutral-800 text-neutral-200 rounded-full p-3 shadow-[0_10px_20px_rgba(0,0,0,0.6)] hover:border-neutral-700 transition-all duration-300 transform hover:scale-110 active:scale-95"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="bg-[#1a1a1a] p-4 rounded-3xl shadow-[inner_0_4px_8px_rgba(0,0,0,0.6)] border border-neutral-800">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                currencyOptions={options}
                                onCurrencyChange={(currency) => setTo(currency)}
                                SelectCurrency={to}
                                amountDisable
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#1e1e1e] text-neutral-100 py-4 rounded-2xl font-bold uppercase tracking-wider text-lg shadow-[0_10px_20px_rgba(0,0,0,0.6)] border border-neutral-800 hover:bg-[#222] transition-all duration-300 hover:shadow-[0_15px_30px_rgba(0,0,0,0.7)] active:scale-[0.98]"
                        >
                            Convert {from.toUpperCase()} to {to.toUpperCase()}
                        </button>
                    </form>
                </div>

                <div className="hidden md:block md:w-1/2 relative bg-[#151515]">
                    <img
                        src={curr}
                        alt="Currency Illustration"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#111] via-transparent to-[#111] opacity-70"></div>
                </div>
            </div>
        </div>
    );
}

export default App
