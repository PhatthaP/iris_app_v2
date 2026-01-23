"use client";

import { useState } from "react";

type PredictResponse = {
  input: {
    sepal_length: number;
    sepal_width: number;
    petal_length: number;
    petal_width: number;
  };
  prediction: {
    class_index: number;
    class_name: string;
  };
};

export default function Home() {
  const [sepalLength, setSepalLength] = useState("5.1");
  const [sepalWidth, setSepalWidth] = useState("3.5");
  const [petalLength, setPetalLength] = useState("1.4");
  const [petalWidth, setPetalWidth] = useState("0.2");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onPredict = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        sepal_length: Number(sepalLength),
        sepal_width: Number(sepalWidth),
        petal_length: Number(petalLength),
        petal_width: Number(petalWidth),
      };

      const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

      const res = await fetch(`${baseUrl}/predict`, {
    
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`API error ${res.status}: ${text}`);
      }

      const data = (await res.json()) as PredictResponse;
      setResult(data);
    } catch (e: any) {
      setError(e?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
      background: "#f6f7fb",
    } as const,
    card: {
      width: "100%",
      maxWidth: 520,
      background: "white",
      borderRadius: 16,
      padding: 24,
      boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
      border: "1px solid rgba(0,0,0,0.06)",
    } as const,
    title: { margin: 0, fontSize: 24 } as const,
    subtitle: { marginTop: 6, marginBottom: 20, opacity: 0.7 } as const,
    grid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 12,
    } as const,
    field: { display: "grid", gap: 6 } as const,
    label: { fontSize: 13, opacity: 0.8 } as const,
    input: {
      width: "100%",
      padding: "10px 12px",
      borderRadius: 10,
      border: "1px solid #d7dbe7",
      outline: "none",
      fontSize: 14,
      background: "#fff",
    } as const,
    button: {
      marginTop: 16,
      width: "100%",
      padding: "12px 14px",
      borderRadius: 12,
      border: "none",
      cursor: "pointer",
      fontSize: 15,
      fontWeight: 600,
      background: "#111827",
      color: "white",
      opacity: loading ? 0.7 : 1,
    } as const,
    resultBox: {
      marginTop: 16,
      padding: 14,
      borderRadius: 12,
      background: "#f3f4f6",
      border: "1px solid rgba(0,0,0,0.06)",
    } as const,
    error: { marginTop: 12, color: "#b91c1c" } as const,
  };

  return (
    <main style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Iris Predictor</h1>
        <div style={styles.subtitle}>กรอกค่า 4 ตัวแปร แล้วกด Predict</div>

        <div style={styles.grid}>
          <div style={styles.field}>
            <div style={styles.label}>Sepal length</div>
            <input
              style={styles.input}
              value={sepalLength}
              onChange={(e) => setSepalLength(e.target.value)}
              inputMode="decimal"
            />
          </div>

          <div style={styles.field}>
            <div style={styles.label}>Sepal width</div>
            <input
              style={styles.input}
              value={sepalWidth}
              onChange={(e) => setSepalWidth(e.target.value)}
              inputMode="decimal"
            />
          </div>

          <div style={styles.field}>
            <div style={styles.label}>Petal length</div>
            <input
              style={styles.input}
              value={petalLength}
              onChange={(e) => setPetalLength(e.target.value)}
              inputMode="decimal"
            />
          </div>

          <div style={styles.field}>
            <div style={styles.label}>Petal width</div>
            <input
              style={styles.input}
              value={petalWidth}
              onChange={(e) => setPetalWidth(e.target.value)}
              inputMode="decimal"
            />
          </div>
        </div>

        <button style={styles.button} onClick={onPredict} disabled={loading}>
          {loading ? "Predicting..." : "Predict"}
        </button>

        {error && <div style={styles.error}>Error: {error}</div>}

        {result && (
          <div style={styles.resultBox}>
            <b>Prediction:</b> {result.prediction.class_name} (class{" "}
            {result.prediction.class_index})
          </div>
        )}
      </div>
    </main>
  );
}
