// server/src/data/mockData.js
// Temporary mock data until DB is fully populated
module.exports = {
    congregations: [
        {
            id: 1,
            name: "New Life Church",
            city: "Petersburg",
            denomination: "Open Bible",
            imageUrl: "https://via.placeholder.com/800x400?text=New+Life+Church",
            themeColor: "#FFA500" // Orange
        },
        {
            id: 2,
            name: "Grace Community",
            city: "Toledo",
            denomination: "Non-denominational",
            imageUrl: "https://via.placeholder.com/800x400?text=Grace+Community",
            themeColor: "#3b82f6" // Blue
        }
    ],
    sermons: [
        {
            id: 101,
            congregationId: 1,
            title: "Walking in Faith",
            preacher: "Pastor James",
            date: "2025-12-01",
            audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
            videoUrl: ""
        }
    ]
};
