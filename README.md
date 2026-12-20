
# Weather Dashboard

## Project Description

The Weather Dashboard is a web application that allows users
to check the weather in different cities. Users can view
current weather conditions, hourly temperatures, chances of
rain, and a seven-day forecast.

Users can also search for cities and save locations so they
can easily access them again. The weather information comes
from the Open-Meteo API, and saved cities are stored in a
Supabase database.

This project was created for INST 377.

## Website Link

https://inst-377-final-project-bice-zeta.vercel.app/

## Target Browsers

The website is designed for modern browsers, including:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari
- Mobile browsers on iOS and Android

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Supabase
- Open-Meteo API
- Chart.js
- SweetAlert2
- Vercel

## Developer Manual

[Developer Manual](#developer-manual)

### Installation

1. Install Node.js 22 or a compatible newer version.
2. Clone the GitHub repository.
3. Open the project folder in a terminal.
4. Run the following command:

    npm install

5. Create a .env file in the main project folder.
6. Add your Supabase project URL and private server key:

    SUPABASE_URL=your_project_url
    SUPABASE_KEY=your_secret_key

7. Make sure the saved_cities table is created in Supabase.

Do not upload the .env file to GitHub.

### Running the Application

Run the following command:

    node index.js

Open the following address in your browser:

    http://localhost:3000

### API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/weather | Gets current weather and forecast data using latitude and longitude. |
| GET | /api/search | Searches for cities using a city name. |
| GET | /api/saved-cities | Gets saved cities from Supabase. |
| POST | /api/saved-cities | Adds a city to the Supabase database. |

### Testing

The application can be tested manually by:

- Opening the home page and checking the weather.
- Opening the forecast page and checking both graphs.
- Searching for a city.
- Saving a city to the database.
- Refreshing the page to check saved cities.
- Selecting a saved city to view its weather.

There are currently no automated tests.

### Known Limitations

- Saved cities are shared between users.
- Users cannot delete saved cities yet.
- Duplicate cities can be saved.
- Weather information depends on the external API.
- Hourly graphs show the current calendar day.

### Future Development

In the future, this website could be improved by adding
user accounts, a delete button for saved cities, weather
icons, severe weather alerts, and more options for
displaying weather information.

### References

- https://open-meteo.com/
- https://supabase.com/
- https://www.chartjs.org/
- https://sweetalert2.github.io/
- https://vercel.com/

The project uses the INST 377 Week 13 starter template.
