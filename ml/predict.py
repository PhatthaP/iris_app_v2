from pathlib import Path
import joblib
import numpy as np


def load_model():
    model_path = Path("artifacts/iris_model.joblib")
    if not model_path.exists():
        raise FileNotFoundError("Model file not found. Please train model first.")

    artifact = joblib.load(model_path)
    return artifact


def predict(sample: list[float]):
    artifact = load_model()
    model = artifact["model"]
    target_names = artifact["target_names"]

    X = np.array(sample).reshape(1, -1)
    pred_class = model.predict(X)[0]
    pred_name = target_names[pred_class]

    return {
        "class_index": int(pred_class),
        "class_name": pred_name,
    }


if __name__ == "__main__":
    # ตัวอย่าง input 1 ชุด (เหมือน Iris dataset)
    sample_input = [5.1, 3.5, 1.4, 0.2]

    result = predict(sample_input)
    print("Input:", sample_input)
    print("Prediction:", result)
