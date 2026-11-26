from conftest import client, cleanup_database


opportunity_data = {
    "title": "Finance Graduate Trainee",
    "company": "Test Financial Group",
    "type": "Graduate Programme",
    "location": "Johannesburg",
    "description": "A graduate opportunity in finance.",
    "skills": [
        "Accounting",
        "Excel",
        "Financial Analysis",
        "Communication"
    ]
}


def test_get_empty_opportunities():
    test_client = client()

    response = test_client.get("/opportunities")

    assert response.status_code == 200
    assert response.json() == []

    cleanup_database()


def test_create_opportunity():
    test_client = client()

    response = test_client.post(
        "/opportunities",
        json=opportunity_data
    )

    assert response.status_code == 201
    assert response.json()["title"] == "Finance Graduate Trainee"
    assert response.json()["message"] == "Opportunity created successfully."

    cleanup_database()


def test_get_opportunity_details():
    test_client = client()

    create_response = test_client.post(
        "/opportunities",
        json=opportunity_data
    )

    opportunity_id = create_response.json()["id"]

    response = test_client.get(
        f"/opportunities/{opportunity_id}"
    )

    assert response.status_code == 200
    assert response.json()["title"] == "Finance Graduate Trainee"
    assert "Accounting" in response.json()["skills"]

    cleanup_database()


def test_get_nonexistent_opportunity():
    test_client = client()

    response = test_client.get("/opportunities/999")

    assert response.status_code == 404
    assert response.json()["detail"] == "Opportunity not found."

    cleanup_database()
