from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
import json
import re

from vector_store import build_vector_store, search

app = Flask(__name__)
CORS(app)

# =========================
# LOAD DATASET
# =========================
with open("train_data.json", "r", encoding="utf-8") as f:
    dataset = json.load(f)

index, texts, data = build_vector_store(dataset)

# =========================
# LOAD MODEL (mT5)
# =========================
model_name = "google/mt5-small"

tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSeq2SeqLM.from_pretrained(model_name)

print("🔥 AI READY (FIXED HINDI ISSUE)")

# =========================
# CLEAN OUTPUT
# =========================
def clean_output(text):
    text = re.sub(r"<extra_id_\d+>", "", text)
    text = re.sub(r"extraid\d+", "", text)
    text = re.sub(r"[^\u0900-\u097Fa-zA-Z0-9\s।,.]", "", text)
    text = re.sub(r"\s+", " ", text)
    return text.strip()

# =========================
# FILTER LANGUAGE
# =========================
def filter_language(results, language):
    if language == "hindi":
        return [r for r in results if r["lang"] == "hi"]
    else:
        return [r for r in results if r["lang"] == "mai"]

# =========================
# ENFORCE LANGUAGE
# =========================
def enforce_language(text, language):
    if language == "hindi":
        text = text.replace("छै", "है").replace("अछि", "है")
    else:
        text = text.replace("है", "छै").replace("हैं", "छै")
    return text

# =========================
# GENERATE RESPONSE (FINAL FIX)
# =========================
def generate_response(user_input, language):

    # 🔍 Search relevant data
    results = search(user_input, index, texts, data, k=5)

    # 🔥 Filter by selected language
    results = filter_language(results, language)

    if not results:
        results = [r for r in data if r["lang"] == ("hi" if language=="hindi" else "mai")][:3]

    # ✅ Better context formatting
    context = "\n".join([f"- {r['text']}" for r in results])

    print("\n🔍 CONTEXT:")
    print(context)

    # =========================
    # STRONG PROMPT (FIXED)
    # =========================
    if language == "hindi":
        prompt = f"""
प्रश्न: {user_input}

नीचे दी गई जानकारी के आधार पर पूरा और स्पष्ट उत्तर लिखें:

{context}

उत्तर हिंदी में:
"""
    else:
        prompt = f"""
प्रश्न: {user_input}

नीचे देल जानकारी के आधार पर पूरा स्पष्ट उत्तर लिखू:

{context}

उत्तर मैथिली में:
"""

    inputs = tokenizer(
        prompt,
        return_tensors="pt",
        truncation=True,
        max_length=512
    )

    outputs = model.generate(
        **inputs,
        max_length=150,
        do_sample=True,
        temperature=0.8,
        top_p=0.95,
        repetition_penalty=1.5
    )

    response = tokenizer.decode(outputs[0], skip_special_tokens=True)

    # 🔥 CLEAN + LANGUAGE FIX
    response = clean_output(response)
    response = enforce_language(response, language)

    # 🚨 FALLBACK IF RESPONSE TOO SHORT
    if len(response.split()) < 4:
        print("⚠️ Weak output → using context")
        return context

    return response

# =========================
# API
# =========================
@app.route("/get_response", methods=["POST"])
def chat():
    data = request.json

    user_input = data.get("user_input", "")
    language = data.get("language", "hindi")

    response = generate_response(user_input, language)

    return jsonify({
        "response": response,
        "language": language
    })

# =========================
# RUN
# =========================
if __name__ == "__main__":
    app.run(debug=True)