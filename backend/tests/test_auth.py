from conftest import client, cleanup_database

def test_user_registration():
    test_client = client()

    response = test_client.post(
        "/register",
        json={
            "full_name": "Test User",
            "email": "newuser@example.com",
            "password": "StrongPassword123!",
        },
    )

    assert response.status_code == 201
    assert response.json()["full_name"] == "Test User"
    assert response.json()["email"] == "newuser@example.com"
    assert "hashed_password" not in response.json()

    cleanup_database()


def test_duplicate_email_registration():
    test_client = client()

    user_data = {
        "full_name": "Test User",
        "email": "duplicate@example.com",
        "password": "StrongPassword123!",
    }

    first_response = test_client.post("/register", json=user_data)
    second_response = test_client.post("/register", json=user_data)

    assert first_response.status_code == 201
    assert second_response.status_code == 409
    assert second_response.json()["detail"] == (
        "An account with this email already exists."
    )

    cleanup_database()


def test_successful_login():
    test_client = client()

    user_data = {
        "full_name": "Login Test User",
        "email": "login@example.com",
        "password": "StrongPassword123!",
    }

    test_client.post("/register", json=user_data)

    response = test_client.post(
        "/login",
        json={
            "email": "login@example.com",
            "password": "StrongPassword123!",
        },
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Login successful!"
    assert response.json()["user"]["email"] == "login@example.com"

    cleanup_database()


def test_login_with_wrong_password():
    test_client = client()

    user_data = {
        "full_name": "Login Test User",
        "email": "wrongpassword@example.com",
        "password": "StrongPassword123!",
    }

    test_client.post("/register", json=user_data)

    response = test_client.post(
        "/login",
        json={
            "email": "wrongpassword@example.com",
            "password": "WrongPassword123!",
        },
    )

    assert response.status_code == 401
    assert response.json()["detail"] == "Incorrect email or password."

    cleanup_database()
