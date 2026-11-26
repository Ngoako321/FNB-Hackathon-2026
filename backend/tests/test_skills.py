from conftest import client, cleanup_database


def create_test_user(test_client):
    response = test_client.post(
        "/register",
        json={
            "full_name": "Skills Test User",
            "email": "skills@example.com",
            "password": "StrongPassword123!",
        },
    )

    return response.json()["id"]


def test_save_user_skills():
    test_client = client()
    user_id = create_test_user(test_client)

    response = test_client.put(
        f"/users/{user_id}/skills",
        json={
            "skills": ["Python", "Java", "SQL", "React"]
        },
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Skills saved successfully."
    assert response.json()["skills"] == ["Python", "Java", "SQL", "React"]

    cleanup_database()


def test_get_user_skills():
    test_client = client()
    user_id = create_test_user(test_client)

    test_client.put(
        f"/users/{user_id}/skills",
        json={"skills": ["Python", "Java", "SQL"]},
    )

    response = test_client.get(f"/users/{user_id}/skills")

    assert response.status_code == 200
    assert response.json()["skills"] == ["Python", "Java", "SQL"]

    cleanup_database()


def test_duplicate_skills_are_removed():
    test_client = client()
    user_id = create_test_user(test_client)

    response = test_client.put(
        f"/users/{user_id}/skills",
        json={"skills": ["Python", "Java", "Python", "SQL", "Java"]},
    )

    assert response.status_code == 200
    assert response.json()["skills"] == ["Python", "Java", "SQL"]

    cleanup_database()


def test_empty_skills_are_rejected():
    test_client = client()
    user_id = create_test_user(test_client)

    response = test_client.put(
        f"/users/{user_id}/skills",
        json={"skills": []},
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Please provide at least one skill."

    cleanup_database()


def test_nonexistent_user_skills():
    test_client = client()

    response = test_client.get("/users/999/skills")

    assert response.status_code == 404
    assert response.json()["detail"] == "User not found."

    cleanup_database()

