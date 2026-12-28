from django.urls import path
from .views import health, new_task
urlpatterns=[path("health/",health,name="health"),path("new/",new_task,name="new-task")]
