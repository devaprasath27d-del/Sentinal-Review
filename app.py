from flask import Flask, request, jsonify
from flask_cors import CORS
import nltk
from nltk.sentiment.vader import SentimentIntensityAnalyzer
from sklearn.feature_extraction.text import TfidfVectorizer
import numpy as np

nltk.download('vader_lexicon', quiet=True)

app = Flask(__name__)
CORS(app)

sia = SentimentIntensityAnalyzer()

def get_label(compound):
    if compound >= 0.05:
        return "Positive"
    elif compound <= -0.05:
        return "Negative"
    return "Neutral"

@app.route('/api/analyze', methods=['POST'])
def analyze():
    data = request.get_json() or {}
    reviews = [r.strip() for r in data.get('reviews', []) if r.strip()]

    if not reviews:
        return jsonify({"error": "No reviews provided"}), 400

    summary = {"Positive": 0, "Neutral": 0, "Negative": 0}
    results = []

    for text in reviews:
        compound = round(sia.polarity_scores(text)['compound'], 3)
        label = get_label(compound)
        summary[label] += 1
        results.append({
            "text": text,
            "label": label,
            "compound": compound
        })

    keywords = []
    try:
        vectorizer = TfidfVectorizer(stop_words='english', max_features=10)
        matrix = vectorizer.fit_transform(reviews)
        words = vectorizer.get_feature_names_out()
        scores = np.asarray(matrix.mean(axis=0)).ravel()
        for i in scores.argsort()[::-1]:
            if scores[i] > 0:
                keywords.append({"word": str(words[i]), "score": round(float(scores[i]), 3)})
    except ValueError:
        pass

    return jsonify({
        "summary": summary,
        "keywords": keywords,
        "results": results
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
