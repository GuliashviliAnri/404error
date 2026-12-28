from django.contrib import admin
from django.urls import include, path
from rest_framework.routers import DefaultRouter
from rest_framework.authtoken.views import obtain_auth_token
from tasks.api import TaskViewSet
router=DefaultRouter()
router.register("tasks",TaskViewSet,basename="task")
urlpatterns=[path("admin/",admin.site.urls),path("tasks/",include("tasks.urls")),path("api/token/",obtain_auth_token),path("api/",include(router.urls))]
