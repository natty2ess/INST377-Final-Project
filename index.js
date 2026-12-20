
const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

app.get('/', (req, res) => {
    res.sendFile('public/index.html', { root: __dirname });
});

app.get('/api/weather', async (req, res) => {
    const lat = req.query.lat;
    const lon = req.query.lon;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(lat)}&longitude=${encodeURIComponent(lon)}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto&forecast_days=7`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Weather request failed');
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Unable to get weather information'
        });
    }
});

app.get('/api/search', async (req, res) => {
    const city = req.query.city;

    if (!city || !city.trim()) {
        return res.status(400).json({
            message: 'Enter a city name'
        });
    }

    try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('City search failed');
        }

        const data = await response.json();
        res.json(data);

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Unable to search for cities'
        });
    }
});

app.get('/api/saved-cities', async (req, res) => {
    const { data, error } = await supabase
        .from('saved_cities')
        .select()
        .order('created_at', { ascending: false });

    if (error) {
        console.log(error);
        res.status(500).json({
            message: 'Unable to get saved cities'
        });
    } else {
        res.json(data);
    }
});

app.post('/api/saved-cities', async (req, res) => {
    const name = req.body.name;
    const admin1 = req.body.admin1;
    const country = req.body.country;
    const latitude = req.body.latitude;
    const longitude = req.body.longitude;

    if (typeof name !== 'string' || !name.trim() ||
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        Math.abs(latitude) > 90 ||
        Math.abs(longitude) > 180) {

        return res.status(400).json({
            message: 'Invalid city information'
        });
    }

    const { data, error } = await supabase
        .from('saved_cities')
        .insert([
            {
                name: name,
                admin1: admin1,
                country: country,
                latitude: latitude,
                longitude: longitude
            }
        ])
        .select();

    if (error) {
        console.log(error);
        res.status(500).json({
            message: 'Unable to save city'
        });
    } else {
        res.json(data);
    }
});

app.listen(port, () => {
    console.log(`App is available on port: ${port}`);
});
