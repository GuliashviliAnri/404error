from django.http import JsonResponse
def health(request):
    return JsonResponse({'status':'ok'})

from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect
from .forms import TaskForm
@login_required
def new_task(request):
    form = TaskForm(request.POST if request.method == "POST" else None)
    if request.method == "POST" and form.is_valid():
        task = form.save(commit=False)
        task.owner = request.user
        task.save()
        return redirect("new-task")
    return render(request, "tasks/new.html", {"form": form})
