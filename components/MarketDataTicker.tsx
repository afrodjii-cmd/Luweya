import React from 'react';

const marketData = [
    { name: 'S&P 500', value: '5,175.27', change: '+0.88%', positive: true },
    { name: 'NASDAQ', value: '16,103.45', change: '+1.25%', positive: true },
    { name: 'FTSE 100', value: '7,669.23', change: '-0.37%', positive: false },
    { name: 'NIKKEI 225', value: '38,820.49', change: '+0.15%', positive: true },
    { name: 'USD/AOA', value: '835.51', change: '+0.05%', positive: true },
    { name: 'EUR/AOA', value: '910.23', change: '-0.11%', positive: false },
];

const MarketDataTicker: React.FC = () => {
    return (
        <div className="bg-luweya-gray-800 text-white py-2 overflow-hidden relative">
            <div className="flex animate-marquee whitespace-nowrap">
                {marketData.concat(marketData).map((item, index) => (
                    <div key={index} className="mx-6 flex items-center space-x-2 text-sm">
                        <span className="font-bold text-luweya-gray-300">{item.name}</span>
                        <span>{item.value}</span>
                        <span className={item.positive ? 'text-green-400' : 'text-red-400'}>{item.change}</span>
                    </div>
                ))}
            </div>
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                }
            `}</style>
        </div>
    );
};

export default MarketDataTicker;
