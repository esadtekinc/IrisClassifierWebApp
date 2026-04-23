import torch
from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from model import IrisClassifier

# ── App setup ────────────────────────────────────────────────────────────────
app = FastAPI(title="Iris Classifier API")

CLASS_NAMES = ["Setosa", "Versicolor", "Virginica"]
MODEL_PATH = "iris_classification_model.pth"

# ── Load model at startup ────────────────────────────────────────────────────
model = IrisClassifier()
try:
    state_dict = torch.load(MODEL_PATH, map_location="cpu", weights_only=True)
    model.load_state_dict(state_dict)
except Exception:
    # Fallback: file might be a full model save
    model = torch.load(MODEL_PATH, map_location="cpu", weights_only=False)
model.eval()

# ── Schemas ──────────────────────────────────────────────────────────────────
class IrisInput(BaseModel):
    sepal_length: float
    sepal_width: float
    petal_length: float
    petal_width: float


class PredictionOutput(BaseModel):
    predicted_class: int
    class_name: str
    probabilities: dict


# ── Routes ───────────────────────────────────────────────────────────────────
@app.get("/")
async def serve_frontend():
    return FileResponse("static/index.html")


@app.post("/predict", response_model=PredictionOutput)
async def predict(data: IrisInput):
    try:
        features = torch.tensor(
            [[data.sepal_length, data.sepal_width, data.petal_length, data.petal_width]],
            dtype=torch.float32,
        )
        with torch.inference_mode():
            logits = model(features)
            probs = torch.softmax(logits, dim=1).squeeze().tolist()
            predicted_class = int(torch.argmax(torch.tensor(probs)).item())

        return PredictionOutput(
            predicted_class=predicted_class,
            class_name=CLASS_NAMES[predicted_class],
            probabilities={
                CLASS_NAMES[i]: round(probs[i] * 100, 2) for i in range(3)
            },
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# ── Static files ─────────────────────────────────────────────────────────────
app.mount("/static", StaticFiles(directory="static"), name="static")
