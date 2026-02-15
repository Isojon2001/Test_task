"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [timeLeft, setTimeLeft] = useState(120)
  const [isExpired, setIsExpired] = useState(false)

  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const [checkboxError, setCheckboxError] = useState(false)

  useEffect(() => {
    if (timeLeft <= 0) {
      setIsExpired(true)
      return
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const handleBuy = () => {
    if (!selectedPlan) {
      alert("Выберите тариф")
      return
    }

    if (!checked) {
      setCheckboxError(true)
      return
    }

    alert(`Покупка тарифа: ${selectedPlan}`)
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#232829] text-white">
      <header className="fixed top-0 left-0 right-0 z-50">
        <div className="flex flex-col bg-[#1D5B43] items-center py-2">
          <p className="text-2xl">Успейте открыть пробную неделю</p>
          <p className={`text-3xl font-bold ${
            timeLeft <= 30 ? "text-red-500 animate-pulse" : "text-[#FFBB00]"
          }`}>
            {minutes}:{seconds.toString().padStart(2, "0")}
          </p>
        </div>
      </header>
      <main className="flex-1 mt-20 flex flex-col items-center w-full">
        <h1 className="text-[40px] font-bold text-center mr-42 my-5">
          Выбери подходящий для себя <span className="text-[#FDB056]">тариф</span>
        </h1>
        <div className="flex flex-col w-[1216px] m-auto gap-8">
          <div className="flex items-start gap-4">
            <img width="380" src="./img.png" alt="Тарифы" />
            <div className="flex flex-col gap-6 w-[750px]">
              <div
                onClick={() => setSelectedPlan("lifetime")}
                className={`relative flex min-w-[748px] h-[190px] bg-[#313637] p-4 rounded-4xl justify-center items-center gap-16 cursor-pointer transition-all
                ${selectedPlan === "lifetime"
                  ? "border-2 border-[#FDB056] scale-[1.02]"
                  : "border border-[#FDB056]"}`}
              >
                <div className="text-center">
                  <p className="text-2xl">Навсегда</p>
                  <p className="text-[50px] font-bold text-[#FDB056]">5990 ₽</p>

                  {!isExpired && (
                    <p className="text-2xl text-[#919191] line-through">18 990 ₽</p>
                  )}
                </div>

                {!isExpired && (
                  <span className="absolute top-0 left-8 bg-[#FD5656] p-2 rounded-lg text-[22px]">-70%</span>
                )}

                {!isExpired && (
                  <span className="absolute top-2 right-6 text-[#FDB056] text-[22px]">Хит!</span>
                )}

                <p className="font-light w-[328px] text-center">
                  Для тех, кто хочет всегда быть в форме и поддерживать здоровье
                </p>
              </div>
              <div className="flex justify-between gap-4">

                <div
                  onClick={() => setSelectedPlan("3m")}
                  className={`flex flex-col gap-4 relative w-[240px] min-h-[335px] bg-[#313637] p-4 rounded-4xl items-center cursor-pointer transition-all
                  ${selectedPlan === "3m"
                    ? "border-2 border-[#FDB056] scale-[1.03]"
                    : ""}`}
                >
                  {!isExpired && (
                    <span className="absolute top-0 left-8 bg-[#FD5656] p-2 rounded-lg text-[22px]">-50%</span>
                  )}

                  <p className="text-2xl mt-10">3 Месяца</p>
                  <p className="text-[50px] font-bold">1990 ₽</p>

                  {!isExpired && (
                    <p className="text-2xl text-[#919191] line-through">3990 ₽</p>
                  )}
                  <p>Привести тело в порядок</p>
                </div>
                <div
                  onClick={() => setSelectedPlan("1m")}
                  className={`flex flex-col gap-4 relative w-[240px] min-h-[335px] bg-[#313637] p-4 rounded-4xl items-center cursor-pointer transition-all
                  ${selectedPlan === "1m"
                    ? "border-2 border-[#FDB056] scale-[1.03]"
                    : ""}`}
                >
                  {!isExpired && (
                    <span className="absolute top-0 left-8 bg-[#FD5656] p-2 rounded-lg text-[22px]">-40%</span>
                  )}

                  <p className="text-2xl mt-10">1 Месяц</p>
                  <p className="text-[50px] font-bold">990 ₽</p>

                  {!isExpired && (
                    <p className="text-2xl text-[#919191] line-through">1050 ₽</p>
                  )}
                  <p>Чтобы получить первые результаты</p>
                </div>
                <div
                  onClick={() => setSelectedPlan("week")}
                  className={`flex flex-col gap-4 relative w-[240px] min-h-[335px] bg-[#313637] p-4 rounded-4xl items-center cursor-pointer transition-all
                  ${selectedPlan === "week"
                    ? "border-2 border-[#FDB056] scale-[1.03]"
                    : ""}`}
                >
                  {!isExpired && (
                    <span className="absolute top-0 left-8 bg-[#FD5656] p-2 rounded-lg text-[22px]">-30%</span>
                  )}
                  <p className="text-2xl mt-10">1 неделя</p>
                  <p className="text-[50px] font-bold">690 ₽</p>

                  {!isExpired && (
                    <p className="text-2xl text-[#919191] line-through">990 ₽</p>
                  )}
                  <p>Чтобы просто начать</p>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="checkbox-buy"
                    className="hidden"
                    checked={checked}
                    onChange={() => {
                      setChecked(!checked)
                      setCheckboxError(false)
                    }}
                  />

                  <label
                    htmlFor="checkbox-buy"
                    className="flex items-center font-light text-[18px] text-[#CDCDCD] cursor-pointer hover:text-white w-[600px]"
                  >
                    <span
                      className={`w-9 h-9 mr-2 flex items-center justify-center border-2 rounded-sm bg-[#232829] transition-all
                      ${checked ? "bg-[#FDB056] border-[#FDB056]" : "border-[#606566]"}
                      ${checkboxError ? "border-red-500 animate-pulse" : ""}`}
                    >
                    </span>

                    <p>
                      Я согласен с <span className='underline'>офертой рекуррентных платежей</span> и <span className='underline'>Политикой конфиденциальности</span>
                    </p>
                  </label>
                </div>

                <button
                  onClick={handleBuy}
                  className="px-32 py-4 text-2xl font-bold rounded-2xl text-black bg-[#FDB056] self-start hover:scale-105 transition-all"
                >
                  Купить
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
