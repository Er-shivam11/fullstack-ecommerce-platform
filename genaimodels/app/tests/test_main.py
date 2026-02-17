from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_generate_description():
    response = client.post("/generate/", json={"prompt": "Tell me about the weather today"})
    assert response.status_code == 200
    assert "description" in response.json()
