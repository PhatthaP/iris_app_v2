from pathlib import Path
import joblib


class IrisModel:
    def __init__(self):
        # backend/app/model_loader.py -> ขึ้นไป root โปรเจกต์
        project_root = Path(__file__).resolve().parents[2]
        model_path = project_root / "artifacts" / "iris_model.joblib"

        if not model_path.exists():
            raise FileNotFoundError(f"Model artifact not found: {model_path}")

        artifact = joblib.load(model_path)
        self.model = artifact["model"]
        self.target_names = artifact["target_names"]

    def predict(self, X):
        pred = self.model.predict(X)[0]
        return {
            "class_index": int(pred),
            "class_name": str(self.target_names[pred]),
        }


iris_model = IrisModel()
