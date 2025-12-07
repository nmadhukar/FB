import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Discovery = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const navigate = useNavigate();

    // Expanded Mock Data
    const allCongregations = [
        { id: 1, name: "New Life Church", city: "Petersburg", type: "Pentecostal", image: "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&q=80" },
        { id: 2, name: "Grace Community", city: "Toledo", type: "Non-denominational", image: "https://images.unsplash.com/photo-1548625361-ec80dcb86071?w=800&q=80" },
        { id: 3, name: "St. Mary's Cathedral", city: "Detroit", type: "Catholic", image: "https://images.unsplash.com/photo-1548544149-4835e62ee5b3?w=800&q=80" },
        { id: 4, name: "Hope Chapel", city: "Cleveland", type: "Baptist", image: "https://images.unsplash.com/photo-1445445290350-12a3b863b15d?w=800&q=80" },
    ];

    // Filter Logic
    const filteredCongregations = allCongregations.filter(cong => {
        const matchesSearch = cong.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cong.city.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = activeFilter === 'All' || cong.type === activeFilter;
        return matchesSearch && matchesFilter;
    });

    const categories = ['All', 'Pentecostal', 'Non-denominational', 'Catholic', 'Baptist'];

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            {/* Search Header */}
            <div className="sticky top-0 z-10 bg-white shadow-sm p-4">
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 flex items-center justify-center bg-orange-500 rounded-full text-white font-bold">
                        +
                    </div>
                    <h1 className="text-xl font-bold text-gray-900">Faith Builder</h1>
                </div>

                <div className="absolute top-4 right-4">
                    <button onClick={() => navigate('/create-congregation')} className="text-sm font-medium text-orange-600 hover:text-orange-700">
                        + Start Church
                    </button>
                </div>

                <div className="relative mb-4">
                    <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="Find a congregation..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-lg focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                </div>

                {/* Categories */}
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveFilter(cat)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${activeFilter === cat
                                ? 'bg-orange-500 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <div className="p-4 flex-1">
                <h2 className="text-lg font-semibold text-gray-800 mb-3">
                    {searchTerm ? 'Search Results' : 'Suggested for You'}
                </h2>

                <div className="space-y-4">
                    {filteredCongregations.length > 0 ? (
                        filteredCongregations.map(cong => (
                            <div
                                key={cong.id}
                                onClick={() => navigate(`/congregation/${cong.id}`)}
                                className="group bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer active:scale-98 transition-transform"
                            >
                                <div className="h-32 overflow-hidden">
                                    <img src={cong.image} alt={cong.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div className="p-4">
                                    <div className="flex justify-between items-start">
                                        <h3 className="text-lg font-bold text-gray-900">{cong.name}</h3>
                                        <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{cong.type}</span>
                                    </div>
                                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                        <MapPin className="w-3 h-3" /> {cong.city}
                                    </p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-10 text-gray-500">
                            <p>No congregations found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Discovery;
