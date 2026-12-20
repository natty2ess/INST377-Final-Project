
# Developer Manual

## Installation

1. Install Node.js 22 or a compatible newer version.
2. Clone the GitHub repository.
3. Open the project folder in a terminal.
4. Run `npm install` to install the dependencies.
5. Create a .env file in the main project folder.

Add the following environment variables:

    SUPABASE_URL=your_project_url
    SUPABASE_KEY=your_secret_key

Keep the secret key private and do not upload the .env file.

## Database Setup

Create a Supabase table named saved_cities with the
following columns:

- id (bigint, identity, primary key)
- name (text)
- admin1 (text)
- country (text)
- latitude (double precision)
- longitude (double precision)
- created_at (timestamp with time zone, default now())

Enable Row Level Security and give the server's service
role SELECT and INSERT permissions.

## Running the Application

Run the following command:

    node index.js

Open http://localhost:3000 in your browser.

The application is also deployed on Vercel.

## API Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | /api/weather | Retrieves weather using lat and lon parameters. |
| GET | /api/search | Searches for locations using the city parameter. |
| GET | /api/saved-cities | Retrieves saved cities from Supabase. |
| POST | /api/saved-cities | Saves a new city to Supabase. |

The POST request uses name, admin1, country,
latitude, and longitude in its JSON body.

## Testing

The website can be tested manually by checking the
current weather, viewing the forecast graphs, searching
for cities, and saving cities to the database.

Refresh the page to make sure saved cities are still
displayed.

There are currently no automated tests.

## Known Limitations

- Saved cities are shared between all visitors.
- Users cannot delete saved cities.
- Duplicate cities can be saved.
- Weather data depends on the Open-Meteo API.
- Hourly graphs display the current calendar day.
- Not all target browsers have been tested.

## Future Improvements

Some future improvements would be adding user accounts,
a delete button for saved cities, weather icons, weather
alerts, and more customization options.

## Deployment

Import the GitHub repository into Vercel using the
Express preset. Add SUPABASE_URL and SUPABASE_KEY
as environment variables and deploy the project.

## References

- https://open-meteo.com/
- https://supabase.com/
- https://www.chartjs.org/
- https://sweetalert2.github.io/
- https://vercel.com/

This project uses the INST 377 Week 13 starter template.
