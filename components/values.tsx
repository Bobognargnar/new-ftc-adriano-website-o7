export function Values() {
  const values = [
    {
      icon: "🏋️",
      title: "FORZA",
    },
    {
      icon: "🛡️",
      title: "TENACIA",
    },
    {
      icon: "💪",
      title: "COSTANZA",
    },
  ]

  return (
    <section className="bg-primary py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
          {values.map((value, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="text-8xl mb-6 text-black">
                {value.icon === "🏋️" && (
                  <svg viewBox="0 0 100 100" className="w-32 h-32" fill="currentColor">
                    <circle cx="20" cy="50" r="15" />
                    <rect x="30" y="45" width="40" height="10" />
                    <circle cx="80" cy="50" r="15" />
                  </svg>
                )}
                {value.icon === "🛡️" && (
                  <svg viewBox="0 0 100 100" className="w-32 h-32" fill="currentColor">
                    <path d="M50 10 L50 90 M30 30 L70 30 M25 50 L75 50 M30 70 L70 70 M50 10 L30 30 L25 50 L30 70 L50 90 L70 70 L75 50 L70 30 Z" />
                  </svg>
                )}
                {value.icon === "💪" && (
                  <svg viewBox="0 0 100 100" className="w-32 h-32" fill="currentColor">
                    <rect x="20" y="35" width="15" height="40" rx="7" />
                    <rect x="65" y="35" width="15" height="40" rx="7" />
                    <rect x="35" y="45" width="30" height="8" />
                  </svg>
                )}
              </div>
              {index < values.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-px h-32 bg-black" />
              )}
              <h3 className="text-3xl md:text-4xl font-bold text-black">{value.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
