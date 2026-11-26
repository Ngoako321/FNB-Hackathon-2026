
from conftest import client, cleanup_database


def test_perfect_opportunity_match():
    test_client = client()

    test_client.post(
        "/opportunities",
        json={
            "title": "Python Developer",
            "company": "Test Company",
            "type": "Internship",
            "location": "Cape Town",
            "description": "Python development opportunity.",
            "skills": ["Python", "SQL", "React"],
        },
    )

    response = test_client.post(
        "/match-opportunities",
        json={"skills": ["Python", "SQL", "React"]},
    )

    assert response.status_code == 200
    assert response.json()[0]["match_percentage"] == 100
    assert response.json()[0]["matching_skills"] == [
        "python", "react", "sql"
    ]
    assert response.json()[0]["missing_skills"] == []

    cleanup_database()


def test_partial_opportunity_match():
    test_client = client()

    test_client.post(
        "/opportunities",
        json={
            "title": "Finance Graduate",
            "company": "Test Finance",
            "type": "Graduate Programme",
            "location": "Johannesburg",
            "description": "Finance graduate opportunity.",
            "skills": ["Accounting", "Excel", "Communication", "SQL"],
        },
    )

    response = test_client.post(
        "/match-opportunities",
        json={"skills": ["Accounting", "Excel"]},
    )

    assert response.status_code == 200
    assert response.json()[0]["match_percentage"] == 50
    assert response.json()[0]["missing_skills"] == [
        "communication", "sql"
    ]

    cleanup_database()


def test_matching_is_case_insensitive():
    test_client = client()

    test_client.post(
        "/opportunities",
        json={
            "title": "Marketing Intern",
            "company": "Test Marketing",
            "type": "Internship",
            "location": "Cape Town",
            "description": "Marketing opportunity.",
            "skills": ["Social Media", "Communication"],
        },
    )

    response = test_client.post(
        "/match-opportunities",
        json={"skills": ["SOCIAL MEDIA", "communication"]},
    )

    assert response.status_code == 200
    assert response.json()[0]["match_percentage"] == 100

    cleanup_database()


def test_empty_skills_are_rejected():
    test_client = client()

    response = test_client.post(
        "/match-opportunities",
        json={"skills": []},
    )

    assert response.status_code == 400
    assert response.json()["detail"] == "Please provide at least one skill."

    cleanup_database()


def test_matching_without_opportunities():
    test_client = client()

    response = test_client.post(
        "/match-opportunities",
        json={"skills": ["Python", "SQL"]},
    )

    assert response.status_code == 200
    assert response.json() == []

    cleanup_database()
