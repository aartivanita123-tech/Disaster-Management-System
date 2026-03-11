from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# ---------------- HOME TEST ROUTE ----------------
@app.route("/")
def home():
    return jsonify({
        "message": "✅ Vimoksha Backend is running successfully"
    })

# ---------------- ALERT DATA ----------------
@app.route("/alerts", methods=["GET"])
def alerts():
    return jsonify({
        "assam": "Flood emergency – High priority",
        "maharashtra": "Heatwave alert – Medium priority",
        "karnataka": "Monitoring phase – Low priority"
    })

# ---------------- RELIEF CALCULATOR ----------------
@app.route("/calculate", methods=["POST"])
def calculate():
    data = request.json

    men = data.get("men", 0)
    women = data.get("women", 0)
    children = data.get("children", 0)

    population = men + women + children

    water_required = population * 3
    food_required = population * 500

    return jsonify({
        "population": population,
        "water_required_liters": water_required,
        "food_required_grams": food_required
    })

# ---------------- RUN SERVER ----------------
if __name__ == "__main__":
    app.run(debug=True)
