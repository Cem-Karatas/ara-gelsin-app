import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Plus, CreditCard, Trash2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

const savedCards = [
    { id: '1', type: 'Mastercard', last4: '8842', color: 'from-blue-500 to-purple-600' },
    { id: '2', type: 'Visa', last4: '4521', color: 'from-indigo-500 to-blue-600' },
];

const transactions = [
    {
        id: '1',
        type: 'expense',
        title: 'Zirve Döner',
        category: 'Yemek',
        amount: -220,
        date: '30 Ocak 2026',
    },
    {
        id: '2',
        type: 'income',
        title: 'Cüzdan Yükleme',
        category: 'Bakiye',
        amount: 500,
        date: '29 Ocak 2026',
    },
    {
        id: '3',
        type: 'expense',
        title: 'Havalimanı Transferi',
        category: 'Transfer',
        amount: -1400,
        date: '28 Ocak 2026',
    },
    {
        id: '4',
        type: 'expense',
        title: 'Market Alışverişi',
        category: 'Market',
        amount: -185,
        date: '27 Ocak 2026',
    },
    {
        id: '5',
        type: 'income',
        title: 'Cüzdan Yükleme',
        category: 'Bakiye',
        amount: 1000,
        date: '25 Ocak 2026',
    },
];

export default function Wallet() {
    const navigate = useNavigate();
    const [balance, setBalance] = useState(450);
    const [showAddMoney, setShowAddMoney] = useState(false);
    const [addAmount, setAddAmount] = useState('');

    const handleAddMoney = () => {
        if (addAmount && !isNaN(Number(addAmount))) {
            setBalance(balance + Number(addAmount));
            setShowAddMoney(false);
            setAddAmount('');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Header */}
            <div className="bg-white px-4 py-4 flex items-center gap-3 sticky top-0 z-10 shadow-sm">
                <button onClick={() => navigate('/dashboard')} className="p-1">
                    <ArrowLeft className="w-6 h-6 text-[#212121]" />
                </button>
                <h1 className="text-xl font-bold text-[#212121]">Cüzdanım</h1>
            </div>

            <div className="px-4 py-6 space-y-6">
                {/* Balance Card */}
                <div className="bg-gradient-to-br from-[#FF6D00] to-[#FF8A00] rounded-3xl p-6 text-white shadow-xl">
                    <p className="text-sm text-orange-100 mb-2">Cüzdan Bakiyem</p>
                    <div className="flex items-end justify-between mb-6">
                        <h2 className="text-5xl font-bold">{balance.toFixed(2)}₺</h2>
                        <button
                            onClick={() => setShowAddMoney(true)}
                            className="bg-white bg-opacity-20 backdrop-blur-sm p-3 rounded-full hover:bg-opacity-30 transition-colors"
                        >
                            <Plus className="w-6 h-6 text-white" />
                        </button>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="flex-1 bg-white bg-opacity-20 h-1 rounded-full" />
                        <span className="text-xs text-orange-100">Ara Gelsin Wallet</span>
                    </div>
                </div>

                {/* Saved Payment Methods */}
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-[#212121]">Kayıtlı Kartlarım</h2>
                        <button className="text-[#FF6D00] font-semibold text-sm">+ Yeni Ekle</button>
                    </div>
                    <div className="space-y-3">
                        {savedCards.map((card) => (
                            <div
                                key={card.id}
                                className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-12 h-12 bg-gradient-to-br ${card.color} rounded-xl flex items-center justify-center`}>
                                        <CreditCard className="w-6 h-6 text-white" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-[#212121]">{card.type}</p>
                                        <p className="text-sm text-gray-600">•••• {card.last4}</p>
                                    </div>
                                </div>
                                <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                                    <Trash2 className="w-5 h-5 text-red-500" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Transaction History */}
                <div>
                    <h2 className="text-lg font-bold text-[#212121] mb-4">Son İşlemler</h2>
                    <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                        {transactions.map((transaction, index) => (
                            <div
                                key={transaction.id}
                                className={`p-4 flex items-center justify-between ${index !== transactions.length - 1 ? 'border-b border-gray-100' : ''
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-10 h-10 rounded-full flex items-center justify-center ${transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100'
                                            }`}
                                    >
                                        {transaction.type === 'income' ? (
                                            <ArrowDownLeft className="w-5 h-5 text-green-600" />
                                        ) : (
                                            <ArrowUpRight className="w-5 h-5 text-red-600" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-[#212121]">{transaction.title}</p>
                                        <p className="text-xs text-gray-500">{transaction.date}</p>
                                    </div>
                                </div>
                                <p
                                    className={`font-bold text-lg ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                                        }`}
                                >
                                    {transaction.amount > 0 ? '+' : ''}
                                    {transaction.amount}₺
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Add Money Button */}
                <button
                    onClick={() => setShowAddMoney(true)}
                    className="w-full bg-[#FF6D00] text-white py-4 rounded-xl font-bold hover:bg-[#FF8A00] transition-colors"
                >
                    Para Yükle
                </button>
            </div>

            {/* Add Money Modal */}
            {showAddMoney && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
                    <div className="bg-white rounded-2xl p-6 max-w-sm w-full">
                        <h2 className="text-xl font-bold text-[#212121] mb-4">Para Yükle</h2>
                        <div className="mb-6">
                            <label className="block text-sm font-semibold text-[#212121] mb-2">
                                Yüklenecek Tutar
                            </label>
                            <div className="relative">
                                <input
                                    type="number"
                                    value={addAmount}
                                    onChange={(e) => setAddAmount(e.target.value)}
                                    placeholder="0"
                                    className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-2xl font-bold text-[#212121] focus:outline-none focus:ring-2 focus:ring-[#FF6D00] focus:border-transparent"
                                />
                                <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-2xl font-bold text-gray-400">
                                    ₺
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-2 mt-3">
                                {[100, 250, 500].map((amount) => (
                                    <button
                                        key={amount}
                                        onClick={() => setAddAmount(amount.toString())}
                                        className="bg-gray-100 text-[#212121] py-2 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                                    >
                                        {amount}₺
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setShowAddMoney(false);
                                    setAddAmount('');
                                }}
                                className="flex-1 bg-gray-100 text-[#212121] py-3 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                            >
                                İptal
                            </button>
                            <button
                                onClick={handleAddMoney}
                                className="flex-1 bg-[#FF6D00] text-white py-3 rounded-xl font-semibold hover:bg-[#FF8A00] transition-colors"
                            >
                                Yükle
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
