const mockData = require('../data/mockData');
const supabase = require('../config/supabase');

// For MVP, mixing mock data with Supabase hooks.
// Once DB is ready, replace mockData with supabase queries.

exports.getAllCongregations = async (req, res) => {
    // TODO: Add Supabase 'select' call here
    // const { data, error } = await supabase.from('congregations').select('*');
    // if (error) return res.status(500).json({ error: error.message });

    res.json(mockData.congregations);
};

exports.getCongregationById = async (req, res) => {
    const id = parseInt(req.params.id);
    const congregation = mockData.congregations.find(c => c.id === id);

    if (!congregation) {
        return res.status(404).json({ message: 'Congregation not found' });
    }
    res.json(congregation);
};
