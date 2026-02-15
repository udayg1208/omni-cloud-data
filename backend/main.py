import asyncio
from fastapi import FastAPI, HTTPException, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import sqlite3
import os
import datetime
import psutil
from sklearn.linear_model import LinearRegression
import numpy as np

app = FastAPI(title="Advanced Multi-Cloud Data Platform")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Advanced State Management
app_state = {
    "current_cloud": "aws",
    "logs": [f"[{datetime.datetime.now().strftime('%H:%M:%S')}] System Initialized on AWS"],
    "cost_simulation": {"aws": 150.25, "azure": 145.50, "gcp": 130.80},
}

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# SQLite Databases represent the Cloud Storage
DB_PATHS = {
    "aws": os.path.join(BASE_DIR, "storage", "aws_bucket", "aws_lake.db"),
    "azure": os.path.join(BASE_DIR, "storage", "azure_container", "azure_lake.db"),
    "gcp": os.path.join(BASE_DIR, "storage", "gcp_bucket", "gcp_lake.db"),
}

DATASET_SRC = os.path.join(BASE_DIR, "data", "ecommerce_sales.csv")
active_connections: list[WebSocket] = []

# --- System Analytics (psutil) ---
def get_system_metrics():
    # Return genuine hardware utilization
    return {
        "cpu_percent": psutil.cpu_percent(interval=None),
        "ram_percent": psutil.virtual_memory().percent
    }

# --- Database ETL Setup ---
def setup_databases():
    # Ensure dirs exist
    for path in DB_PATHS.values():
        os.makedirs(os.path.dirname(path), exist_ok=True)
    
    # Bootstrap AWS if no data exists anywhere
    if os.path.exists(DATASET_SRC) and not os.path.exists(DB_PATHS["aws"]):
        df = pd.read_csv(DATASET_SRC)
        # Add a sequential Day column for ML later
        df['DayIndex'] = range(1, len(df) + 1)
        conn = sqlite3.connect(DB_PATHS["aws"])
        df.to_sql('sales', conn, if_exists='replace', index=False)
        conn.close()

setup_databases()

# --- Logging & WebSocket Broadcaster ---
async def broadcast_state():
    state_msg = {
        "type": "state_update",
        "current_cloud": app_state["current_cloud"],
        "logs": app_state["logs"][-20:], # Only send last 20
        "costs": app_state["cost_simulation"],
        "metrics": get_system_metrics()
    }
    for connection in active_connections:
        try:
            await connection.send_json(state_msg)
        except WebSocketDisconnect:
            active_connections.remove(connection)

def add_log(msg: str):
    timestamp = datetime.datetime.now().strftime('%H:%M:%S')
    app_state["logs"].append(f"[{timestamp}] {msg}")

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    active_connections.append(websocket)
    try:
        while True:
            # Continuously broadcast every 1.5 seconds for realtime metrics
            await asyncio.sleep(1.5)
            await broadcast_state()
    except WebSocketDisconnect:
        if websocket in active_connections:
            active_connections.remove(websocket)


class SwitchCloudRequest(BaseModel):
    target_cloud: str

@app.post("/api/switch-cloud")
async def switch_cloud(req: SwitchCloudRequest):
    target = req.target_cloud.lower()
    current = app_state["current_cloud"]
    
    if target == current:
        return {"status": "success"}

    add_log(f">>> Initiating ETL Migration to {target.upper()} from {current.upper()}")
    await broadcast_state()

    # Simulate true ETL: Extract from current DB, Load into Target DB
    src_db = DB_PATHS.get(current)
    tgt_db = DB_PATHS.get(target)
    
    try:
        # Extract
        conn_src = sqlite3.connect(src_db)
        df = pd.read_sql_query("SELECT * FROM sales", conn_src)
        conn_src.close()
        add_log(f"Extracted {len(df)} rows from {current.upper()} database.")
        await broadcast_state()
        
        # Artificial delay to simulate heavy data transfer
        await asyncio.sleep(1)
        
        # Load
        conn_tgt = sqlite3.connect(tgt_db)
        df.to_sql('sales', conn_tgt, if_exists='replace', index=False)
        conn_tgt.close()
        add_log(f"Successfully loaded data into {target.upper()} database.")
        
        # Cleanup source to prove migration
        os.remove(src_db)
        
    except Exception as e:
        add_log(f"ETL Error: {str(e)}")

    app_state["current_cloud"] = target
    add_log(f"Active Compute Node switched to: {target.upper()}")
    await broadcast_state()
    return {"status": "success"}

@app.get("/api/process-data")
async def process_data():
    current = app_state["current_cloud"]
    db_path = DB_PATHS[current]
    
    if not os.path.exists(db_path):
        raise HTTPException(status_code=404, detail="Data not available in current cloud.")
    
    add_log(f"Running Aggregation Query on {current.upper()} compute instances...")
    await broadcast_state()
    
    conn = sqlite3.connect(db_path)
    df = pd.read_sql_query("SELECT * FROM sales", conn)
    conn.close()
    
    # 1. Revenue by Category
    rev_by_cat = df.groupby('Category')['Revenue'].sum().reset_index()
    category_chart_data = rev_by_cat.rename(columns={"Category": "name", "Revenue": "value"}).to_dict('records')
    
    # 2. Revenue by Region
    rev_by_region = df.groupby('Region')['Revenue'].sum().reset_index()
    region_chart_data = rev_by_region.rename(columns={"Region": "name", "Revenue": "value"}).to_dict('records')
    
    add_log("Aggregations completed.")
    await broadcast_state()
    
    return {
        "status": "success",
        "category_data": category_chart_data,
        "region_data": region_chart_data,
        "total_revenue": float(df['Revenue'].sum()),
    }

@app.get("/api/train-ml")
async def train_ml():
    current = app_state["current_cloud"]
    db_path = DB_PATHS[current]
    
    add_log(f"Spinning up ML worker nodes in {current.upper()}...")
    await broadcast_state()
    
    # CPU spike simulation by crunching numbers? Not strictly necessary, psutil picks up generic web load
    await asyncio.sleep(1) # simulate training time
    
    conn = sqlite3.connect(db_path)
    df = pd.read_sql_query("SELECT Date, DayIndex, Revenue FROM sales ORDER BY DayIndex", conn)
    conn.close()
    
    # Feature engineering for Scikit Learn
    X = df[['DayIndex']].values
    y = df['Revenue'].values
    
    add_log("Training Scikit-Learn Linear Regression model...")
    await broadcast_state()
    
    model = LinearRegression()
    model.fit(X, y)
    
    # Create prediction outputs for the UI
    predictions = model.predict(X)
    
    # Also predict next 3 days
    last_day = X[-1][0]
    future_X = np.array([[last_day+1], [last_day+2], [last_day+3]])
    future_y = model.predict(future_X)
    
    # Format data for Recharts payload
    ml_chart_data = []
    for i in range(len(X)):
        ml_chart_data.append({
            "day": int(X[i][0]),
            "actual": float(y[i]),
            "predicted": float(predictions[i])
        })
    for i in range(len(future_X)):
        ml_chart_data.append({
            "day": int(future_X[i][0]),
            "actual": None,
            "predicted": float(future_y[i])
        })
        
    add_log(f"ML Model Trained. R^2 Score: {model.score(X,y):.2f}")
    await broadcast_state()
    
    return {
        "status": "success",
        "ml_data": ml_chart_data
    }

@app.post("/api/simulate-failover")
async def simulate_failover():
    import random
    clouds = ["aws", "azure", "gcp"]
    current = app_state["current_cloud"]
    add_log(f"ALERT: Simulated failure on {current.upper()} node detected!")
    
    available = [c for c in clouds if c != current]
    target = random.choice(available)
    
    add_log(f"CRITICAL: Emergency Failover protocol engaged! Rerouting to {target.upper()}...")
    req = SwitchCloudRequest(target_cloud=target)
    
    # Run the ETL failover asynchronously and wait wrapper
    await switch_cloud(req)
    
    return {"status": "success", "new_cloud": target}
