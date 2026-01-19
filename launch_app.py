#!/usr/bin/env python3
"""
WealthTrack Application Launcher
Automatically installs dependencies and launches the app in Chrome browser
"""

import os
import sys
import subprocess
import webbrowser
import time
import json
from pathlib import Path

def check_node_installed():
    """Check if Node.js is installed"""
    try:
        result = subprocess.run(['node', '--version'], 
                              capture_output=True, text=True, shell=True)
        if result.returncode == 0:
            print(f"✓ Node.js found: {result.stdout.strip()}")
            return True
        else:
            print("✗ Node.js not found")
            print("Please install Node.js from https://nodejs.org/")
            return False
    except (subprocess.CalledProcessError, FileNotFoundError):
        print("✗ Node.js not found")
        print("Please install Node.js from https://nodejs.org/")
        return False

def check_npm_installed():
    """Check if npm is installed"""
    try:
        result = subprocess.run(['npm', '--version'], 
                              capture_output=True, text=True, shell=True)
        if result.returncode == 0:
            print(f"✓ npm found: {result.stdout.strip()}")
            return True
        else:
            print("✗ npm not found")
            return False
    except (subprocess.CalledProcessError, FileNotFoundError):
        print("✗ npm not found")
        return False

def install_dependencies():
    """Install npm dependencies"""
    print("Installing dependencies...")
    try:
        subprocess.run(['npm', 'install'], check=True, shell=True)
        print("✓ Dependencies installed successfully")
        return True
    except subprocess.CalledProcessError:
        print("✗ Failed to install dependencies")
        return False

def start_development_server():
    """Start the Vite development server"""
    print("Starting development server...")
    try:
        # Start the server in background
        process = subprocess.Popen(['npm', 'run', 'dev'], 
                                 stdout=subprocess.PIPE, 
                                 stderr=subprocess.PIPE,
                                 text=True, shell=True)
        
        # Wait a bit for server to start and capture output
        time.sleep(5)
        
        # Try to read the port from output
        port = "3000"
        # Wait a bit longer to capture the server startup output
        time.sleep(8)
        try:
            # Read server output to find the actual port
            output_lines = []
            # Try to read available output
            while True:
                line = process.stdout.readline() if process.stdout and not process.stdout.closed else None
                if line:
                    output_lines.append(line)
                    if "Local:" in line and "://localhost:" in line:
                        import re
                        port_match = re.search(r'localhost:(\d+)', line)
                        if port_match:
                            port = port_match.group(1)
                            break
                else:
                    # Also check stderr
                    err_line = process.stderr.readline() if process.stderr and not process.stderr.closed else None
                    if err_line:
                        output_lines.append(err_line)
                        if "Local:" in err_line and "://localhost:" in err_line:
                            import re
                            port_match = re.search(r'localhost:(\d+)', err_line)
                            if port_match:
                                port = port_match.group(1)
                                break
                    else:
                        break
        except:
            # If we can't parse the port, default to 3000 or incrementally try 3001, 3002, etc.
            # In practice, Vite will show which port it's using
            pass
        
        # Check if server started successfully
        poll = process.poll()
        if poll is None:
            print(f"✓ Development server started successfully on port {port}")
            return process, port
        else:
            print("✗ Failed to start development server")
            return None, None
    except Exception as e:
        print(f"✗ Error starting server: {e}")
        return None, None

def open_in_chrome(url="http://localhost:3000"):
    """Open the application in Chrome browser"""
    print(f"Opening {url} in Chrome...")
    
    # Try different methods to open Chrome
    chrome_paths = [
        "C:/Program Files/Google/Chrome/Application/chrome.exe",
        "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/usr/bin/google-chrome",
        "chrome"
    ]
    
    for chrome_path in chrome_paths:
        try:
            if os.path.exists(chrome_path) or chrome_path == "chrome":
                subprocess.run([chrome_path, url], check=True, shell=True)
                print("✓ Application opened in Chrome")
                return True
        except (subprocess.CalledProcessError, FileNotFoundError):
            continue
    
    # Fallback to default browser
    print("Chrome not found, opening in default browser...")
    webbrowser.open(url)
    return True

def create_env_file():
    """Create .env.local file if it doesn't exist"""
    env_file = Path('.env.local')
    if not env_file.exists():
        print("Creating .env.local file...")
        env_content = """# WealthTrack Environment Variables
# Add your Gemini API key here if needed
GEMINI_API_KEY=your_api_key_here
"""
        env_file.write_text(env_content)
        print("✓ Created .env.local file")

def main():
    """Main function to run the launcher"""
    print("=" * 50)
    print("WealthTrack Application Launcher")
    print("=" * 50)
    
    # Check prerequisites
    if not check_node_installed():
        sys.exit(1)
    
    if not check_npm_installed():
        sys.exit(1)
    
    # Create env file
    create_env_file()
    
    # Install dependencies
    if not install_dependencies():
        sys.exit(1)
    
    # Start server
    server_process, port = start_development_server()
    if not server_process:
        sys.exit(1)
    
    # Open in Chrome
    time.sleep(2)  # Give server time to fully start
    open_in_chrome(f"http://localhost:{port}")
    
    print("\n" + "=" * 50)
    print("Application is running!")
    print(f"Server URL: http://localhost:{port}")
    print("Press Ctrl+C to stop the server")
    print("=" * 50)
    
    try:
        # Keep the script running
        server_process.wait()
    except KeyboardInterrupt:
        print("\nShutting down server...")
        server_process.terminate()
        print("Server stopped.")

if __name__ == "__main__":
    main()