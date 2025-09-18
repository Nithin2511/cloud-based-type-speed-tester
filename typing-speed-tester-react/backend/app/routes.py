from flask import jsonify, request, Blueprint
# We don't need 'db' or the models anymore for the demo
# from app import db
# from app.models import User, TestResult
import random

bp = Blueprint('main', __name__, url_prefix='/api')

# This part is unchanged, as it doesn't use the database
TEXT_SAMPLES = [
    "The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet.",
    "Technology has revolutionized the way we live and work. From smartphones to AI, innovation shapes our future.",
    "The sun dipped below the horizon, painting the sky in shades of orange and pink.",
]

@bp.route('/get_text', methods=['GET'])
def get_text():
    return jsonify({'text': random.choice(TEXT_SAMPLES)})


# --- MODIFIED FOR DEMO ---
@bp.route('/submit_result', methods=['POST'])
def submit_result():
    # We no longer save anything to the database.
    # Instead, we just pretend the submission was successful and always return a sample badge.
    print("Demo mode: Received submission, returning mock badge.")
    
    mock_badges = [
        {'name': 'Speedster 🚀', 'desc': 'Typed at over 50 WPM!'}
    ]
    return jsonify({'status': 'success (demo)', 'badges': mock_badges})


# --- MODIFIED FOR DEMO ---
@bp.route('/leaderboard', methods=['GET'])
def leaderboard():
    # We no longer query the database.
    # Instead, we return a hardcoded list of fake high scores.
    print("Demo mode: Returning mock leaderboard data.")
    
    mock_leaderboard = [
        {'id': 1, 'username': 'PlayerOne', 'wpm': 98.2, 'accuracy': 99.1},
        {'id': 2, 'username': 'TypingPro', 'wpm': 85.7, 'accuracy': 97.5},
        {'id': 3, 'username': 'KeyMaster', 'wpm': 76.0, 'accuracy': 98.2},
        {'id': 4, 'username': 'Guest', 'wpm': 64.5, 'accuracy': 95.0},
    ]
    return jsonify(mock_leaderboard)