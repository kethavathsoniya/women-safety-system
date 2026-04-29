from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return "Women Safety Backend Running"

@app.route("/sos", methods=["POST"])
def sos():
    data = request.json
    lat = data.get("latitude")
    lon = data.get("longitude")

    print("SOS ALERT!")
    print("Location:", lat, lon)

    return jsonify({"status": "SOS received"})

if __name__ == "__main__":
    print("Starting Flask server...")
    app.run(host="0.0.0.0", port=5000, debug=True)