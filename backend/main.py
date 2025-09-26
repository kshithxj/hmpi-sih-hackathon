import pandas as pd
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import datetime

class NewSample(BaseModel):
    well_id: int
    arsenic_ugL: float
    lead_ugL: float
    cadmium_ugL: float

app = FastAPI()

origins = ["http://localhost:5173", "http://localhost:3000"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

df = pd.read_csv('data.csv')
df['timestamp'] = pd.to_datetime(df['timestamp'])

HEAVY_METALS = {'arsenic': {'Si': 10},'lead': {'Si': 10},'cadmium': {'Si': 3}}

def calculate_hmpi(row):
    hmpi, num_metals = 0, 0
    for metal, params in HEAVY_METALS.items():
        metal_col = f'{metal}_ugL'
        if metal_col in row.index and pd.notna(row[metal_col]):
            Mi, Si = row[metal_col], params['Si']
            Pi = (Mi / Si) if Si > 0 else 0
            num_metals += 1
            hmpi += Pi
    return (hmpi / num_metals) if num_metals > 0 else 0

def get_risk_level(hmpi):
    if hmpi < 1: return "Low"
    elif 1 <= hmpi < 2: return "Moderate"
    else: return "High"

def process_data_for_frontend():
    latest_samples = df.loc[df.groupby('well_id')['timestamp'].idxmax()].copy()
    latest_samples['hmpi'] = latest_samples.apply(calculate_hmpi, axis=1)
    latest_samples['risk'] = latest_samples['hmpi'].apply(get_risk_level)
    return latest_samples

@app.get("/api/wells")
def get_wells_data():
    processed_df = process_data_for_frontend()
    return processed_df.to_dict(orient="records")

@app.get("/api/wells/{well_id}")
def get_well_history(well_id: int):
    well_df = df[df['well_id'] == well_id].copy()
    well_df['timestamp'] = well_df['timestamp'].dt.strftime('%Y-%m-%d')
    return well_df.to_dict(orient="records")

@app.post("/api/samples")
def add_new_sample(sample: NewSample):
    global df
    well_info = df[df['well_id'] == sample.well_id].iloc[0]
    new_data = {
        'well_id': sample.well_id, 'name': well_info['name'],
        'lat': well_info['lat'], 'lon': well_info['lon'],
        'timestamp': datetime.datetime.now(),
        'arsenic_ugL': sample.arsenic_ugL, 'lead_ugL': sample.lead_ugL, 'cadmium_ugL': sample.cadmium_ugL
    }
    df = pd.concat([df, pd.DataFrame([new_data])], ignore_index=True)
    new_hmpi = calculate_hmpi(pd.Series(new_data))
    new_risk = get_risk_level(new_hmpi)
    return {"message": "Sample added successfully", "new_risk": new_risk, "hmpi": new_hmpi}