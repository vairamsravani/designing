const API_BASE = "http://localhost:8000";

function getOutputEl() {
    return document.getElementById("output");
}

function setLoading(show) {
    document.getElementById("loading").style.display = show ? "block" : "none";
}

async function getRecommendation() {
    const data = {
        gender: document.getElementById("gender").value.trim(),
        occasion: document.getElementById("occasion").value.trim(),
        budget: document.getElementById("budget").value.trim(),
        style: document.getElementById("style").value.trim(),
        colors: document.getElementById("colors").value.trim()
    };

    if (!data.gender || !data.occasion || !data.budget || !data.style || !data.colors) {
        getOutputEl().textContent = "Please fill in all fields.";
        return;
    }

    setLoading(true);
    getOutputEl().textContent = "";

    try {
        const res = await fetch(`${API_BASE}/recommend`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();
        if (!res.ok) {
            getOutputEl().textContent = result.detail ? JSON.stringify(result.detail, null, 2) : result.message || "Request failed.";
            return;
        }
        getOutputEl().textContent = typeof result.response === "string" ? result.response : JSON.stringify(result.response, null, 2);
    } catch (err) {
        getOutputEl().textContent = "Error: " + err.message + "\n\nIs the backend running? (uvicorn main:app --reload)";
    } finally {
        setLoading(false);
    }
}

async function analyzeImage() {
    const fileInput = document.getElementById("imageFile");
    if (!fileInput.files || !fileInput.files[0]) {
        getOutputEl().textContent = "Please select an image file.";
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);

    setLoading(true);
    getOutputEl().textContent = "";

    try {
        const res = await fetch(`${API_BASE}/analyze-image`, {
            method: "POST",
            body: formData
        });

        const result = await res.json();
        if (!res.ok) {
            getOutputEl().textContent = result.detail ? JSON.stringify(result.detail, null, 2) : result.message || "Request failed.";
            return;
        }
        getOutputEl().textContent = typeof result.response === "string" ? result.response : JSON.stringify(result.response, null, 2);
    } catch (err) {
        getOutputEl().textContent = "Error: " + err.message + "\n\nIs the backend running? (uvicorn main:app --reload)";
    } finally {
        setLoading(false);
    }
}
