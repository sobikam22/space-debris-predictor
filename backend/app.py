from flask import Flask, request, jsonify, render_template_string
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv
import json
from datetime import datetime, timedelta
import math

app = Flask(__name__)
CORS(app)

# Load credentials
load_dotenv()
SPACETRACK_USER = os.getenv("SPACETRACK_USER")
SPACETRACK_PASS = os.getenv("SPACETRACK_PASS")

def fetch_tle(norad_id=None, sat_name=None):
    """Fetch TLE data from Space-Track API"""
    LOGIN_URL = "https://www.space-track.org/ajaxauth/login"
    
    if norad_id:
        TLE_URL = f"https://www.space-track.org/basicspacedata/query/class/tle_latest/NORAD_CAT_ID/{norad_id}/ORDINAL/1/format/tle"
    elif sat_name:
        TLE_URL = f"https://www.space-track.org/basicspacedata/query/class/tle_latest/OBJECT_NAME/{sat_name}/ORDINAL/1/format/tle"
    else:
        raise Exception("Need norad_id or sat_name")

    with requests.Session() as s:
        login_data = {"identity": SPACETRACK_USER, "password": SPACETRACK_PASS}
        r = s.post(LOGIN_URL, data=login_data)
        if "You must be logged in" in r.text:
            raise Exception("Login failed: check credentials")

        tle_res = s.get(TLE_URL)
        tle_res.raise_for_status()
        tle = tle_res.text.strip().splitlines()
        if len(tle) < 2:
            raise Exception("No TLE found")
        return tle

def fetch_satellite_catalog():
    """Fetch satellite catalog from Space-Track API"""
    LOGIN_URL = "https://www.space-track.org/ajaxauth/login"
    CATALOG_URL = "https://www.space-track.org/basicspacedata/query/class/gp/COUNTRY_CODE/UNKNOWN/format/json"
    
    with requests.Session() as s:
        login_data = {"identity": SPACETRACK_USER, "password": SPACETRACK_PASS}
        r = s.post(LOGIN_URL, data=login_data)
        if "You must be logged in" in r.text:
            raise Exception("Login failed: check credentials")

        catalog_res = s.get(CATALOG_URL)
        catalog_res.raise_for_status()
        return catalog_res.json()

def calculate_orbital_elements(tle_lines):
    """Calculate orbital elements from TLE data"""
    if len(tle_lines) < 2:
        return None
    
    line1 = tle_lines[0]
    line2 = tle_lines[1]
    
    # Extract orbital elements from TLE
    inclination = float(line2[8:16])
    raan = float(line2[17:25])  # Right Ascension of Ascending Node
    eccentricity = float("0." + line2[26:33])
    arg_perigee = float(line2[34:42])
    mean_anomaly = float(line2[43:51])
    mean_motion = float(line2[52:63])
    
    # Calculate semi-major axis from mean motion
    # n = sqrt(GM/a^3) where GM = 3.986004418e14 m^3/s^2
    GM = 3.986004418e14
    n_rad_per_sec = mean_motion * 2 * math.pi / 86400  # Convert rev/day to rad/s
    semi_major_axis = (GM / (n_rad_per_sec**2))**(1/3) / 1000  # Convert to km
    
    # Calculate altitude (approximate)
    earth_radius = 6371  # km
    altitude = semi_major_axis - earth_radius
    
    return {
        "inclination": inclination,
        "raan": raan,
        "eccentricity": eccentricity,
        "arg_perigee": arg_perigee,
        "mean_anomaly": mean_anomaly,
        "mean_motion": mean_motion,
        "semi_major_axis": semi_major_axis,
        "altitude": altitude
    }

def calculate_collision_risk(primary_elements, secondary_elements=None):
    """Calculate collision risk based on orbital elements"""
    # Simplified risk calculation
    # In reality, this would involve complex orbital mechanics
    
    risk_factors = {
        "altitude_risk": 0.1,
        "inclination_risk": 0.1,
        "eccentricity_risk": 0.1,
        "debris_density": 0.3
    }
    
    # Altitude-based risk (higher altitude = more debris)
    if primary_elements["altitude"] > 800:
        risk_factors["altitude_risk"] = 0.4
    elif primary_elements["altitude"] > 600:
        risk_factors["altitude_risk"] = 0.3
    elif primary_elements["altitude"] > 400:
        risk_factors["altitude_risk"] = 0.2
    
    # Inclination-based risk
    if 80 < primary_elements["inclination"] < 100:  # Polar orbits
        risk_factors["inclination_risk"] = 0.3
    elif 50 < primary_elements["inclination"] < 60:  # ISS-like orbits
        risk_factors["inclination_risk"] = 0.2
    
    # Eccentricity-based risk
    if primary_elements["eccentricity"] > 0.1:
        risk_factors["eccentricity_risk"] = 0.3
    
    # Calculate overall risk score
    total_risk = sum(risk_factors.values()) / len(risk_factors)
    
    # Convert to percentage
    risk_percentage = min(total_risk * 100, 100)
    
    # Determine risk level
    if risk_percentage < 10:
        risk_level = "low"
    elif risk_percentage < 30:
        risk_level = "medium"
    elif risk_percentage < 60:
        risk_level = "high"
    else:
        risk_level = "critical"
    
    return {
        "risk_percentage": round(risk_percentage, 2),
        "risk_level": risk_level,
        "risk_factors": risk_factors,
        "recommendations": generate_recommendations(risk_level, primary_elements)
    }

def generate_recommendations(risk_level, elements):
    """Generate safety recommendations based on risk level and orbital elements"""
    recommendations = []
    
    if risk_level == "low":
        recommendations.append("Current orbital parameters are within safe limits")
        recommendations.append("Continue regular monitoring")
    elif risk_level == "medium":
        recommendations.append("Consider implementing collision avoidance maneuvers")
        recommendations.append("Increase monitoring frequency")
        recommendations.append("Review orbital maintenance schedule")
    elif risk_level == "high":
        recommendations.append("Immediate collision avoidance maneuvers recommended")
        recommendations.append("Consider orbital plane change")
        recommendations.append("Implement emergency monitoring protocols")
    else:  # critical
        recommendations.append("URGENT: Immediate action required")
        recommendations.append("Execute emergency collision avoidance")
        recommendations.append("Contact mission control immediately")
    
    # Altitude-specific recommendations
    if elements["altitude"] > 800:
        recommendations.append("High altitude orbit - monitor debris density closely")
    
    # Inclination-specific recommendations
    if 80 < elements["inclination"] < 100:
        recommendations.append("Polar orbit - be aware of debris from polar launches")
    
    return recommendations

# API endpoints
@app.route("/api/search", methods=["GET"])
def search():
    """Search for satellite TLE data"""
    norad = request.args.get("norad_id")
    name = request.args.get("name")

    try:
        tle = fetch_tle(norad_id=norad, sat_name=name)
        elements = calculate_orbital_elements(tle)
        risk_analysis = calculate_collision_risk(elements) if elements else None
        
        return jsonify({
            "tle": tle,
            "orbital_elements": elements,
            "risk_analysis": risk_analysis,
            "timestamp": datetime.now().isoformat()
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/satellites", methods=["GET"])
def get_satellites():
    """Get list of satellites from catalog"""
    try:
        catalog = fetch_satellite_catalog()
        # Filter and format satellite data
        satellites = []
        for sat in catalog[:100]:  # Limit to first 100 for performance
            satellites.append({
                "norad_id": sat.get("NORAD_CAT_ID", ""),
                "name": sat.get("OBJECT_NAME", "Unknown"),
                "country": sat.get("COUNTRY_CODE", "Unknown"),
                "launch_date": sat.get("LAUNCH_DATE", ""),
                "object_type": sat.get("OBJECT_TYPE", "Unknown")
            })
        
        return jsonify({"satellites": satellites})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/risk-analysis", methods=["POST"])
def risk_analysis():
    """Perform comprehensive risk analysis"""
    try:
        data = request.get_json()
        primary_object = data.get("primary_object")
        secondary_object = data.get("secondary_object")
        time_horizon = data.get("time_horizon", 72)
        
        # Fetch TLE data for primary object
        primary_tle = fetch_tle(norad_id=primary_object if primary_object.isdigit() else None, 
                               sat_name=primary_object if not primary_object.isdigit() else None)
        primary_elements = calculate_orbital_elements(primary_tle)
        
        # Fetch TLE data for secondary object if provided
        secondary_elements = None
        if secondary_object:
            secondary_tle = fetch_tle(norad_id=secondary_object if secondary_object.isdigit() else None,
                                    sat_name=secondary_object if not secondary_object.isdigit() else None)
            secondary_elements = calculate_orbital_elements(secondary_tle)
        
        # Calculate risk analysis
        risk_analysis = calculate_collision_risk(primary_elements, secondary_elements)
        
        return jsonify({
            "primary_object": {
                "tle": primary_tle,
                "orbital_elements": primary_elements
            },
            "secondary_object": {
                "tle": secondary_tle if secondary_object else None,
                "orbital_elements": secondary_elements
            },
            "risk_analysis": risk_analysis,
            "time_horizon": time_horizon,
            "timestamp": datetime.now().isoformat()
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/health", methods=["GET"])
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "timestamp": datetime.now().isoformat()})

# Simple frontend for testing
@app.route("/")
def index():
    html = """
    <!DOCTYPE html>
    <html>
    <head>
        <title>Space Debris Predictor API</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; }
            .container { max-width: 800px; margin: 0 auto; }
            .endpoint { background: #f5f5f5; padding: 15px; margin: 10px 0; border-radius: 5px; }
            .method { background: #007bff; color: white; padding: 2px 8px; border-radius: 3px; font-size: 12px; }
            .url { font-family: monospace; color: #333; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>🚀 Space Debris Predictor API</h1>
            <p>Backend API for space debris risk analysis and satellite tracking.</p>
            
            <div class="endpoint">
                <span class="method">GET</span> <span class="url">/api/search?norad_id=25544</span>
                <p>Search for satellite TLE data by NORAD ID or name</p>
            </div>
            
            <div class="endpoint">
                <span class="method">GET</span> <span class="url">/api/satellites</span>
                <p>Get list of satellites from Space-Track catalog</p>
            </div>
            
            <div class="endpoint">
                <span class="method">POST</span> <span class="url">/api/risk-analysis</span>
                <p>Perform comprehensive risk analysis with orbital parameters</p>
            </div>
            
            <div class="endpoint">
                <span class="method">GET</span> <span class="url">/api/health</span>
                <p>Health check endpoint</p>
            </div>
        </div>
    </body>
    </html>
    """
    return render_template_string(html)

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)

