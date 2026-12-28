from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from .models import Task

class TaskAPITests(APITestCase):
    def test_other_user_task_is_hidden(self):
        User = get_user_model()
        ana = User.objects.create_user(username="ana")
        gio = User.objects.create_user(username="gio")
        task = Task.objects.create(owner=gio, title="Private")
        self.client.force_authenticate(user=ana)
        response = self.client.get(f"/api/tasks/{task.pk}/")
        self.assertEqual(response.status_code, 404)

    def test_empty_title_rejected(self):
        user = get_user_model().objects.create_user(username="ana")
        self.client.force_authenticate(user=user)
        response = self.client.post("/api/tasks/", {"title": ""}, format="json")
        self.assertEqual(response.status_code, 400)

from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

class TaskFlowTests(APITestCase):
    def test_task_flow(self):
        user = get_user_model().objects.create_user(username="student")
        self.client.force_authenticate(user=user)
        created = self.client.post("/api/tasks/", {"title":"Ship API"}, format="json")
        self.assertEqual(created.status_code, 201)
        url = f"/api/tasks/{created.data['id']}/"
        updated = self.client.patch(url, {"done":True}, format="json")
        self.assertEqual(updated.status_code, 200)
        self.assertTrue(updated.data["done"])
        self.assertEqual(self.client.delete(url).status_code, 204)
        self.assertEqual(self.client.get(url).status_code, 404)

    def test_list_is_private(self):
        from tasks.models import Task
        User = get_user_model()
        a = User.objects.create_user(username="a")
        b = User.objects.create_user(username="b")
        Task.objects.create(owner=a, title="Mine")
        Task.objects.create(owner=b, title="Private")
        self.client.force_authenticate(user=a)
        response = self.client.get("/api/tasks/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual([x["title"] for x in response.data["results"]], ["Mine"])

    def test_unauthenticated(self):
        self.assertEqual(self.client.get("/api/tasks/").status_code,401)

    def test_api_token(self):
        from rest_framework.authtoken.models import Token
        user=get_user_model().objects.create_user(username="token-user",password="practice-only")
        response=self.client.post("/api/token/",{"username":"token-user","password":"practice-only"})
        self.assertEqual(response.status_code,200)
        self.client.credentials(HTTP_AUTHORIZATION="Token "+response.data["token"])
        self.assertEqual(self.client.get("/api/tasks/").status_code,200)

    def test_filter(self):
        user=get_user_model().objects.create_user(username="filter-user")
        Task.objects.create(owner=user,title="Done",done=True)
        Task.objects.create(owner=user,title="Open")
        self.client.force_authenticate(user=user)
        response=self.client.get("/api/tasks/?done=true")
        self.assertEqual(response.status_code,200)
        self.assertEqual([r["title"] for r in response.data["results"]],["Done"])

