# WealthTrack Application Launcher

This project includes an automated launcher script to easily set up and run the WealthTrack application.

## How to Use the Launcher

### Python Script (Recommended)
1. Make sure you have Python, Node.js, and npm installed
2. Run the launcher script:
   ```bash
   python launch_app.py
   ```
   Or if your system uses python3:
   ```bash
   python3 launch_app.py
   ```

### Batch File (Windows only)
Alternatively, you can use the batch file on Windows:
```bash
launch.bat
```

## What the Launcher Does

1. Checks if Node.js and npm are installed
2. Creates a `.env.local` file if it doesn't exist
3. Installs all necessary npm dependencies
4. Starts the Vite development server
5. Automatically opens the application in Chrome (or your default browser if Chrome isn't found)

## Prerequisites

- Python 3.x
- Node.js (v18 or higher recommended)
- npm package manager
- Google Chrome (optional, for automatic browser opening)

## Troubleshooting

- If you encounter permission errors, make sure you have write access to the project directory
- If the server fails to start, check if port 3000 is already in use by another application
- Make sure all dependencies installed correctly; if not, try running `npm install` manually

## Stopping the Application

To stop the running application, press `Ctrl+C` in the terminal where the launcher is running.