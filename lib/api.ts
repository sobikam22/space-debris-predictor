const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export interface Satellite {
  norad_id: string;
  name: string;
  country: string;
  launch_date: string;
  object_type: string;
}

export interface OrbitalElements {
  inclination: number;
  raan: number;
  eccentricity: number;
  arg_perigee: number;
  mean_anomaly: number;
  mean_motion: number;
  semi_major_axis: number;
  altitude: number;
}

export interface RiskAnalysis {
  risk_percentage: number;
  risk_level: 'low' | 'medium' | 'high' | 'critical';
  risk_factors: {
    altitude_risk: number;
    inclination_risk: number;
    eccentricity_risk: number;
    debris_density: number;
  };
  recommendations: string[];
}

export interface TLEData {
  tle: string[];
  orbital_elements: OrbitalElements;
  risk_analysis: RiskAnalysis;
  timestamp: string;
}

export interface RiskAnalysisRequest {
  primary_object: string;
  secondary_object?: string;
  time_horizon?: number;
}

export interface RiskAnalysisResponse {
  primary_object: {
    tle: string[];
    orbital_elements: OrbitalElements;
  };
  secondary_object?: {
    tle: string[];
    orbital_elements: OrbitalElements;
  };
  risk_analysis: RiskAnalysis;
  time_horizon: number;
  timestamp: string;
}

export class SpaceTrackAPI {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  async searchSatellite(noradId?: string, name?: string): Promise<TLEData> {
    const params = new URLSearchParams();
    if (noradId) params.append('norad_id', noradId);
    if (name) params.append('name', name);

    const response = await fetch(`${this.baseUrl}/api/search?${params}`);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  }

  async getSatellites(): Promise<{ satellites: Satellite[] }> {
    const response = await fetch(`${this.baseUrl}/api/satellites`);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  }

  async performRiskAnalysis(request: RiskAnalysisRequest): Promise<RiskAnalysisResponse> {
    const response = await fetch(`${this.baseUrl}/api/risk-analysis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  }

  async healthCheck(): Promise<{ status: string; timestamp: string }> {
    const response = await fetch(`${this.baseUrl}/api/health`);
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  }
}

export const spaceTrackAPI = new SpaceTrackAPI();

