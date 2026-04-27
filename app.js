const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

app.get('/', async (req, res) => {
    try {
        const az = await axios.get('http://169.254.169.254/latest/meta-data/placement/availability-zone');
        const region = az.data.slice(0, -1);

        res.json({
            region: region,
            availabilityZone: az.data
        });
    } catch (err) {
        res.status(500).send('Error fetching metadata');
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

