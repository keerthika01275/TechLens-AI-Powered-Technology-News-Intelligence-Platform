import unittest
from fastapi.testclient import TestClient
from app.main import app
from app.db.database import Base, engine, SessionLocal
from app.db.seed import seed_technologies

client = TestClient(app)


class TestTechLensE2E(unittest.TestCase):

    @classmethod
    def setUpClass(cls):
        Base.metadata.create_all(bind=engine)
        with SessionLocal() as db:
            seed_technologies(db)

    def test_01_health_check(self):
        response = client.get("/health")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json(), {"status": "healthy"})

    def test_02_root_endpoint(self):
        response = client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("message", response.json())

    def test_03_get_technologies(self):
        response = client.get("/api/technologies/")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertGreater(len(data), 0)
        self.assertIn("name", data[0])

    def test_04_user_registration_and_login(self):
        # Register
        reg_payload = {
            "full_name": "Test Engineer",
            "email": "e2e_test_user@techlens.ai",
            "password": "SecurePassword123!"
        }
        reg_resp = client.post("/api/auth/register", json=reg_payload)
        self.assertIn(reg_resp.status_code, [200, 400])  # 400 if already exists

        # Login
        login_payload = {
            "email": "e2e_test_user@techlens.ai",
            "password": "SecurePassword123!"
        }
        login_resp = client.post("/api/auth/login", json=login_payload)
        self.assertEqual(login_resp.status_code, 200)
        token_data = login_resp.json()
        self.assertIn("access_token", token_data)

        # Authenticated Profile
        headers = {"Authorization": f"Bearer {token_data['access_token']}"}
        me_resp = client.get("/api/auth/me", headers=headers)
        self.assertEqual(me_resp.status_code, 200)
        self.assertEqual(me_resp.json()["email"], "e2e_test_user@techlens.ai")

    def test_05_ai_summarization(self):
        payload = {"text": "Artificial Intelligence models are advancing rapidly with transformer architectures."}
        response = client.post("/api/ai/summarize", json=payload)
        self.assertEqual(response.status_code, 200)
        self.assertIn("summary", response.json())

    def test_06_ai_insights(self):
        payload = {"technology_name": "Generative AI", "description": "Large language models"}
        response = client.post("/api/ai/insights", json=payload)
        self.assertEqual(response.status_code, 200)
        self.assertIn("ai_insights", response.json())

    def test_07_global_search(self):
        response = client.get("/api/search/?q=AI")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("technologies", data)
        self.assertIn("articles", data)
        self.assertIn("research_papers", data)


if __name__ == "__main__":
    unittest.main()
