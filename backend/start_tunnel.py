from pyngrok import ngrok
import time

# Set your authtoken (REPLACE with your actual token)
NGROK_AUTHTOKEN = "383eapeWYkAzakBAIcqa6XvJqrR_78LrxKPpw6LJ4cETqPxdJ"

# Authenticate
ngrok.set_auth_token(NGROK_AUTHTOKEN)

# Start tunnel to port 8000
public_url = ngrok.connect(8000, "http")
print(f"✅ Public URL: {public_url}")

# Keep tunnel alive
print("🚀 Tunnel is running! Press Ctrl+C to stop.")
try:
    while True:
        time.sleep(1)
except KeyboardInterrupt:
    print("\n⏹️ Stopping tunnel...")
    ngrok.kill()