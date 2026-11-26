from fastapi.testclient import TestClient
from main import app
from conftest import client, cleanup_database

def test_home_endpint():
    test_client = client()

    response = test_client.get("/")

    assert response.status_code == 200
    assert response.json() == {
        "message": "Welcome to LinkU API",
        "status" : "Running",
    }

    cleanup_database()

def test_health_endpoint():
    test_client = client()

    response = test_client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "Healthy",
        "application": "LinkU",
    }

    cleanup_database()
