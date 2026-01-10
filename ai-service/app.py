from flask import Flask
from routes.ai_routes import ai_bp

app = Flask(__name__)

# Register routes
app.register_blueprint(ai_bp, url_prefix="/ai")

@app.route("/")
def health_check():
    return {"status": "AI Service Running"}

if __name__ == "__main__":
    app.run(debug=True, port=5001)
