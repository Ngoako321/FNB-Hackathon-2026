
from conftest import client, cleanup_database


def create_test_user(test_client):
    response = test_client.post(
        "/register",
        json={
            "full_name": "Application Test User",
            "email": "application@example.com",
            "password": "StrongPassword123!",
        },
    )
    return response.json()["id"]


def create_test_opportunity(test_client):
    response = test_client.post(
        "/opportunities",
        json={
            "title": "Software Developer Intern",
            "company": "Test Company",
            "type": "Internship",
            "location": "Cape Town",
            "description": "A software development internship.",
            "skills": ["Python", "SQL", "React"],
        },
    )
    return response.json()["id"]


def test_submit_application():
    test_client = client()

    user_id = create_test_user(test_client)
    opportunity_id = create_test_opportunity(test_client)

    response = test_client.post(
        "/applications",
        json={
            "user_id": user_id,
            "opportunity_id": opportunity_id,
            "motivation": "I am interested in this opportunity.",
        },
    )

    assert response.status_code == 201
    assert response.json()["message"] == "Application submitted successfully."
    assert response.json()["user_id"] == user_id
    assert response.json()["opportunity_id"] == opportunity_id
    assert response.json()["status"] == "Pending"

    cleanup_database()


def test_application_with_nonexistent_user():
    test_client = client()
    opportunity_id = create_test_opportunity(test_client)

    response = test_client.post(
        "/applications",
        json={
            "user_id": 999,
            "opportunity_id": opportunity_id,
            "motivation": "I am interested.",
        },
    )

    assert response.status_code == 404
    assert response.json()["detail"] == "User not found."

    cleanup_database()


def test_application_with_nonexistent_opportunity():
    test_client = client()
    user_id = create_test_user(test_client)

    response = test_client.post(
        "/applications",
        json={
            "user_id": user_id,
            "opportunity_id": 999,
            "motivation": "I am interested.",
        },
    )

    assert response.status_code == 404
    assert response.json()["detail"] == "Opportunity not found."

    cleanup_database()


def test_empty_motivation_is_rejected():
    test_client = client()
    user_id = create_test_user(test_client)
    opportunity_id = create_test_opportunity(test_client)

    response = test_client.post(
        "/applications",
        json={
            "user_id": user_id,
            "opportunity_id": opportunity_id,
            "motivation": "   ",
        },
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Motivation cannot be empty."

    cleanup_database()


def test_get_user_applications():
    test_client = client()
    user_id = create_test_user(test_client)
    opportunity_id = create_test_opportunity(test_client)

    test_client.post(
        "/applications",
        json={
            "user_id": user_id,
            "opportunity_id": opportunity_id,
            "motivation": "I would like to join this company.",
        },
    )

    response = test_client.get(
        f"/applications?user_id={user_id}"
    )

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["user_id"] == user_id
    assert response.json()[0]["opportunity_id"] == opportunity_id

    cleanup_database()
