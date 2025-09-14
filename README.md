# Space Debris Predictor

A comprehensive space debris risk analysis system that integrates real satellite data from Space-Track API with AI-powered collision risk assessment.

## Features

- **Real-time Satellite Data**: Fetches live satellite TLE (Two-Line Element) data from Space-Track API
- **AI Risk Analysis**: Calculates collision probabilities and risk factors using orbital mechanics
- **Interactive Dashboard**: Modern React-based UI with real-time data visualization
- **Satellite Selection**: Choose from thousands of satellites in the Space-Track database
- **Risk Assessment**: Get detailed risk analysis with recommendations
- **3D Visualization**: Interactive orbital visualization (coming soon)

## Project Structure

```
space-debris-predictor/
├── backend/                 # Flask API server
│   ├── app.py              # Main Flask application
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
├── app/                    # Next.js frontend pages
├── components/             # React components
├── lib/                    # Utility functions and API client
├── start-backend.bat      # Windows script to start backend
├── start-frontend.bat     # Windows script to start frontend
└── README.md              # This file
```

## Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- Space-Track API credentials (free registration required)

## Quick Start

### 1. Get Space-Track API Credentials

1. Visit [Space-Track.org](https://www.space-track.org)
2. Create a free account
3. Note your username and password

### 2. Configure Backend

1. Navigate to the `backend` folder
2. Update the `.env` file with your Space-Track credentials:
   ```
   SPACETRACK_USER=your_username
   SPACETRACK_PASS=your_password
   ```

### 3. Start the Backend

**Option A: Using the batch script (Windows)**
```bash
start-backend.bat
```

**Option B: Manual setup**
```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
python app.py
```

The backend will start on `http://localhost:5000`

### 4. Start the Frontend

**Option A: Using the batch script (Windows)**
```bash
start-frontend.bat
```

**Option B: Manual setup**
```bash
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

## Usage

1. **Select a Satellite**: Use the dropdown to choose from thousands of satellites in the Space-Track database, or enter a NORAD ID manually
2. **Run Risk Analysis**: Click "Run AI Prediction" to fetch TLE data and calculate collision risks
3. **View Results**: See detailed risk analysis including:
   - Collision probability percentage
   - Risk level classification
   - Orbital elements (altitude, inclination, eccentricity, etc.)
   - Risk factors breakdown
   - Safety recommendations
   - Raw TLE data

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /api/search?norad_id={id}` - Search for satellite by NORAD ID
- `GET /api/search?name={name}` - Search for satellite by name
- `GET /api/satellites` - Get list of satellites from catalog
- `POST /api/risk-analysis` - Perform comprehensive risk analysis
- `GET /api/health` - Health check endpoint

## Technology Stack

### Backend
- **Flask**: Python web framework
- **Space-Track API**: Real satellite data source
- **Skyfield**: Astronomical calculations
- **Flask-CORS**: Cross-origin resource sharing

### Frontend
- **Next.js 14**: React framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Radix UI**: Component library
- **Lucide React**: Icons

## Risk Analysis Algorithm

The system calculates collision risk based on:

1. **Orbital Elements**: Altitude, inclination, eccentricity
2. **Debris Density**: Historical data on space debris concentration
3. **Orbital Congestion**: Traffic density in specific orbital regions
4. **Solar Activity**: Impact on atmospheric drag and orbital decay

Risk levels are classified as:
- **Low**: < 10% collision probability
- **Medium**: 10-30% collision probability  
- **High**: 30-60% collision probability
- **Critical**: > 60% collision probability

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Space-Track.org](https://www.space-track.org) for providing satellite data
- [NASA](https://nasa.gov) for orbital mechanics research
- [Space-Track API](https://www.space-track.org/documentation) for data access

## Support

For issues and questions:
1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed description
3. Include error logs and steps to reproduce

## Roadmap

- [ ] Real-time 3D orbital visualization
- [ ] Historical trend analysis
- [ ] Collision prediction alerts
- [ ] Multi-satellite risk assessment
- [ ] Export functionality for reports
- [ ] Mobile-responsive design improvements

