from flask import Blueprint, request, jsonify
from controllers.ai_controller import score_case, assign_dca

ai_bp = Blueprint("ai_bp", __name__)

@ai_bp.route("/score", methods=["POST"])
def score():
    data = request.json
    return jsonify(score_case(data))

@ai_bp.route("/assign-dca", methods=["POST"])
def assign():
    data = request.json
    return jsonify(assign_dca(data))
