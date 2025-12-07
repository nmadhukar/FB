import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, BookOpen, Users, Calendar, MessageCircle, Send } from 'lucide-react';

const CongregationHub = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState('resources');
    const [rsvpEvents, setRsvpEvents] = useState<number[]>([]);
    const [chatMessage, setChatMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, user: "Sarah", text: "Is the potluck still happening?" },
        { id: 2, user: "Pastor James", text: "Yes! 5pm sharp." }
    ]);

    // Mock Data
    const congregation = {
        name: id === '1' ? "New Life Church" : "Grace Community",
        image: id === '1'
            ? "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=800&q=80"
            : "https://images.unsplash.com/photo-1548625361-ec80dcb86071?w=800&q=80"
    };

    const toggleRsvp = (eventId: number) => {
        if (rsvpEvents.includes(eventId)) {
            setRsvpEvents(rsvpEvents.filter(id => id !== eventId));
        } else {
            setRsvpEvents([...rsvpEvents, eventId]);
        }
    };

    const sendMessage = () => {
        if (!chatMessage.trim()) return;
        setMessages([...messages, { id: Date.now(), user: "You", text: chatMessage }]);
        setChatMessage('');
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'resources':
                return (
                    <div className="space-y-4 p-4 pb-20">
                        <h3 className="font-bold text-lg mb-2">Latest Sermons</h3>
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex items-start gap-3">
                                <div className="w-12 h-12 bg-gray-200 rounded-lg flex-shrink-0 flex items-center justify-center text-xs text-gray-500">Audio</div>
                                <div>
                                    <h4 className="font-semibold text-gray-800">Walking in Faith Pt. {i}</h4>
                                    <p className="text-xs text-gray-500">Dec {i + 1}, 2025 • Pastor James</p>
                                    <button className="mt-2 text-xs text-orange-600 font-medium">Listen Now</button>
                                </div>
                            </div>
                        ))}
                    </div>
                );
            case 'events':
                return (
                    <div className="space-y-4 p-4 pb-20">
                        <h3 className="font-bold text-lg mb-2">Upcoming Events</h3>
                        {[101, 102].map(eventId => (
                            <div key={eventId} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-semibold text-gray-800">Sunday Service</h4>
                                        <p className="text-sm text-gray-500">Sunday, 10:00 AM</p>
                                        <p className="text-xs text-gray-400 mt-1">Main Sanctuary</p>
                                    </div>
                                    <div className="text-center bg-gray-50 p-2 rounded">
                                        <div className="text-xs text-gray-400 uppercase">Dec</div>
                                        <div className="font-bold text-lg text-gray-800">{eventId === 101 ? '12' : '19'}</div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => toggleRsvp(eventId)}
                                    className={`mt-4 w-full py-2 rounded-lg text-sm font-medium transition-colors ${rsvpEvents.includes(eventId)
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-orange-500 text-white hover:bg-orange-600'
                                        }`}
                                >
                                    {rsvpEvents.includes(eventId) ? 'Going ✓' : 'RSVP Now'}
                                </button>
                            </div>
                        ))}
                    </div>
                );
            case 'chat':
                return (
                    <div className="flex flex-col h-[calc(100vh-280px)]">
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {messages.map(msg => (
                                <div key={msg.id} className={`flex flex-col ${msg.user === 'You' ? 'items-end' : 'items-start'}`}>
                                    <span className="text-xs text-gray-400 mb-1">{msg.user}</span>
                                    <div className={`px-4 py-2 rounded-xl max-w-[80%] ${msg.user === 'You' ? 'bg-orange-500 text-white rounded-br-none' : 'bg-white border border-gray-200 rounded-bl-none'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 bg-white border-t border-gray-200 flex gap-2">
                            <input
                                type="text"
                                value={chatMessage}
                                onChange={(e) => setChatMessage(e.target.value)}
                                placeholder="Type a message..."
                                className="flex-1 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-1 focus:ring-orange-500"
                                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                            />
                            <button onClick={sendMessage} className="p-2 bg-orange-500 text-white rounded-full">
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                );
            case 'groups':
                return (
                    <div className="space-y-4 p-4 pb-20">
                        <h3 className="font-bold text-lg mb-2">Small Groups</h3>
                        {[
                            { id: 1, name: "Bible Study", time: "Wed 7pm", members: 12 },
                            { id: 2, name: "Worship Team", time: "Tue 6pm", members: 8 },
                            { id: 3, name: "Youth Group", time: "Fri 6pm", members: 25 },
                        ].map(group => (
                            <div key={group.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
                                <div>
                                    <h4 className="font-semibold text-gray-800">{group.name}</h4>
                                    <p className="text-xs text-gray-500">{group.time} • {group.members} Members</p>
                                </div>
                                <button className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full hover:bg-orange-100 hover:text-orange-600 transition">
                                    Join
                                </button>
                            </div>
                        ))}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Hero Header */}
            <div className="relative h-48 bg-gray-900">
                <img src={congregation.image} alt={congregation.name} className="w-full h-full object-cover opacity-60" />
                <Link to="/" className="absolute top-4 left-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition">
                    <ChevronLeft className="w-6 h-6" />
                </Link>
                <div className="absolute bottom-4 left-4 text-white">
                    <h1 className="text-2xl font-bold shadow-sm">{congregation.name}</h1>
                </div>
            </div>

            {/* Main Content Area */}
            {renderContent()}

            {/* Bottom Navigation */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-2 pb-safe flex justify-around items-center z-50">
                <NavButton active={activeTab === 'resources'} onClick={() => setActiveTab('resources')} icon={BookOpen} label="Resources" />
                <NavButton active={activeTab === 'groups'} onClick={() => setActiveTab('groups')} icon={Users} label="Groups" />
                <NavButton active={activeTab === 'events'} onClick={() => setActiveTab('events')} icon={Calendar} label="Events" />
                <NavButton active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={MessageCircle} label="Chat" />
            </div>
        </div>
    );
};

const NavButton = ({ active, onClick, icon: Icon, label }: any) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center gap-1 p-2 w-full ${active ? 'text-orange-600' : 'text-gray-400'}`}
    >
        <Icon className={`w-6 h-6 ${active ? 'fill-current' : ''}`} />
        <span className="text-[10px] font-medium">{label}</span>
    </button>
);

export default CongregationHub;
