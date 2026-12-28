from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Task
from .serializers import TaskSerializer

class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]
    def get_queryset(self):
        qs = Task.objects.filter(owner=self.request.user).order_by("id")
        done = self.request.query_params.get("done")
        if done in ("true", "false"):
            qs = qs.filter(done=(done == "true"))
        return qs
    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)
