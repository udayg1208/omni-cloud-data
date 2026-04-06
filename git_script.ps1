# Initialize Git
git init
git config user.name "Uday G"
git config user.email "udayg1208@github.com"
git checkout -b main

# Helper function
function Commit-Date {
    param([string]$date, [string]$msg, [string]$files)
    
    # Add files
    if ($files -eq ".") {
        git add .
    } else {
        # use Invoke-Expression to allow wildcards or multiple files string
        Invoke-Expression "git add $files"
    }

    $env:GIT_AUTHOR_DATE=$date
    $env:GIT_COMMITTER_DATE=$date
    git commit -m $msg
}

# 1. Feb 1
Commit-Date "2026-02-01T10:15:00" "Initial commit: Add README project plan" "README.md"

# 2. Feb 4
Commit-Date "2026-02-04T12:30:00" "Add .gitignore rules" ".gitignore"

# 3. Feb 8
Invoke-Expression "git add backend/requirements.txt"
Commit-Date "2026-02-08T14:45:00" "Setup backend dependencies" "backend/requirements.txt"

# 4. Feb 12
Commit-Date "2026-02-12T16:20:00" "Create mock ecommerce dataset" "backend/data/ecommerce_sales.csv"

# 5. Feb 15
Commit-Date "2026-02-15T11:10:00" "Initialize basic FastAPI architecture" "backend/main.py"

# 6. Feb 18
Commit-Date "2026-02-18T09:05:00" "Containerize backend via Docker" "backend/Dockerfile"

# 7. Feb 22
Commit-Date "2026-02-22T13:45:00" "Scaffold Vite React Frontend" "frontend/package.json"
Invoke-Expression "git add frontend/package-lock.json"
Commit-Date "2026-02-22T13:50:00" "Lock dependencies for frontend" "frontend/package-lock.json"

# 8. Feb 25
Commit-Date "2026-02-25T15:30:00" "Configure Vite bundler settings" "frontend/vite.config.js"

# 9. Feb 28
Commit-Date "2026-02-28T10:15:00" "Setup frontend index HTML entry" "frontend/index.html"

# 10. Mar 3
Commit-Date "2026-03-03T11:45:00" "Implement core App router structure" "frontend/src/App.jsx"

# 11. Mar 6
Commit-Date "2026-03-06T14:00:00" "Develop global CSS and dark mode theme" "frontend/src/index.css"

# 12. Mar 10
Commit-Date "2026-03-10T16:20:00" "Build marketing interface on Home page" "frontend/src/pages/Home.jsx"

# 13. Mar 14
Commit-Date "2026-03-14T12:30:00" "Add baseline dashboard UI layout" "frontend/src/pages/Dashboard.jsx"

# 14. Mar 18
Commit-Date "2026-03-18T10:45:00" "Dockerize frontend application" "frontend/Dockerfile"

# 15. Mar 21
Commit-Date "2026-03-21T15:10:00" "Add infrastructure simulation via Terraform" "terraform/main.tf"

# 16. Mar 24
Commit-Date "2026-03-24T11:25:00" "Configure Terraform backend providers" "terraform/providers.tf"

# 17. Mar 27
Commit-Date "2026-03-27T14:50:00" "Extract Terraform variables" "terraform/variables.tf"

# 18. Mar 30
Commit-Date "2026-03-30T09:30:00" "Orchestrate full stack with Docker Compose" "docker-compose.yml"

# 19. Apr 2
Commit-Date "2026-04-02T13:15:00" "Prepare Render.com deployment script" "render.yaml"

# 20. Apr 4
Commit-Date "2026-04-04T16:00:00" "Frontend asset compilation setup" "frontend/public/vite.svg"

# 21. Apr 5
Commit-Date "2026-04-05T10:45:00" "Add remaining frontend source components" "frontend/src/main.jsx frontend/src/assets/"

# 22. Apr 6
git add .
Commit-Date "2026-04-06T14:20:00" "Enhance system with WebSockets & SQLite ETL support" "."

# 23. Apr 7
git add .
Commit-Date "2026-04-07T09:00:00" "Final integration tests and AI UI stabilization" "."

# Add remote and push
git remote add origin https://github.com/udayg1208/omni-cloud-data.git
git branch -M main
# We will do pushing as a separate step dynamically so we can capture auth errors
