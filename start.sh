#!/bin/bash

echo "========================================"
echo "    Object Detector DLM Web"
echo "========================================"
echo ""
echo "Starting local server..."
echo ""
echo "Choose your preferred method:"
echo "1. Python HTTP Server (recommended)"
echo "2. Node.js HTTP Server"
echo "3. PHP Server"
echo "4. Open directly in browser"
echo ""
read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo ""
        echo "Starting Python HTTP Server..."
        echo "Server will be available at: http://localhost:8000"
        echo "Press Ctrl+C to stop the server"
        echo ""
        python3 -m http.server 8000
        ;;
    2)
        echo ""
        echo "Starting Node.js HTTP Server..."
        echo "Server will be available at: http://localhost:8000"
        echo "Press Ctrl+C to stop the server"
        echo ""
        npx http-server -p 8000
        ;;
    3)
        echo ""
        echo "Starting PHP Server..."
        echo "Server will be available at: http://localhost:8000"
        echo "Press Ctrl+C to stop the server"
        echo ""
        php -S localhost:8000
        ;;
    4)
        echo ""
        echo "Opening test page in browser..."
        if command -v xdg-open > /dev/null; then
            xdg-open test.html
        elif command -v open > /dev/null; then
            open test.html
        else
            echo "Could not automatically open browser. Please open test.html manually."
        fi
        
        echo ""
        echo "Opening main application in browser..."
        if command -v xdg-open > /dev/null; then
            xdg-open index.html
        elif command -v open > /dev/null; then
            open index.html
        else
            echo "Could not automatically open browser. Please open index.html manually."
        fi
        
        echo ""
        echo "Note: Some features may not work when opening files directly."
        echo "For best results, use a local server (options 1-3)."
        ;;
    *)
        echo "Invalid choice. Please run the script again."
        exit 1
        ;;
esac

echo ""
echo "Thank you for using Object Detector DLM Web!"
