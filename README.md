# Multi-Cloud Data Platform - V2

This project is an advanced B.Tech 3rd Year Distributed Systems project demonstrating an end-to-end framework to eliminate cloud vendor lock-in. 

## V2 Advanced Features
- **Real-Time WebSockets:** Uses native WebSockets to stream hardware metrics and system logs directly to the dashboard rather than HTTP polling.
- **SQLite ETL (Extract, Transform, Load):** Switching clouds isn't just a file transfer. It rips data out of the current cloud's SQLite Database and inserts it into the target cloud's architecture.
- **Machine Learning Engine:** Introduces the `scikit-learn` framework to crunch datasets and dynamically output predictive visualizations for Data lakes.
- **True Hardware Monitoring:** The backend utilizes `psutil` to track the *genuine* CPU and RAM limits of the compute node during processing.

## How to Deploy Online For Free!

If you wish to deploy this to the internet so your professors can view it from their own laptops, follow this free 2-step process:

### Step 1: Deploy the Backend (Render.com)
The backend requires a persistent disk for the Python SQLite databases.
1. Create a free account on [Render.com](https://render.com).
2. Upload this entire project folder to a GitHub repository.
3. In Render Dashboard, click **New > Blueprint**.
4. Connect your GitHub repository. Render will automatically read the `render.yaml` file I created in this project and launch the Python FastAPI web server.
5. Once deployed, copy your Backend URL (e.g., `https://multi-cloud-backend.onrender.com`).

### Step 2: Deploy the Frontend (Vercel)
1. Create a free account on [Vercel](https://vercel.com).
2. Click **Add New > Project** and import the exact same GitHub repository.
3. Under the **Framework Preset**, select **Vite**.
4. Change the **Root Directory** to `frontend`.
5. Open the **Environment Variables** tab and add these two:
   - `VITE_API_URL`: Set this to `https://[YOUR_RENDER_URL_HERE]/api`
   - `VITE_WS_URL`: Set this to `wss://[YOUR_RENDER_URL_HERE]/ws`
6. Click **Deploy!**

The frontend will automatically configure to strike the live backend!
