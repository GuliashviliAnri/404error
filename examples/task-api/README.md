# Task API — 404error საცნობარო პროექტი

ჯერ დამოუკიდებლად ააწყე Django კურსის პროექტი და შემდეგ გამოიყენე ეს ვერსია საკუთარი გადაწყვეტის შესადარებლად.

- Python 3.12+, ცალკე venv, `pip install -r requirements.txt`
- `python manage.py migrate` (ნაგულისხმევად ლოკალური SQLite)
- `python manage.py test`
- `python manage.py createsuperuser`
- `python manage.py runserver`
- PostgreSQL-ისთვის დააყენე DB_NAME, DB_USER, DB_PASSWORD, DB_HOST და DB_PORT გარემოს ცვლადებში, შემდეგ migrate და test. ტესტებისთვის ცალკე DB და მისი შექმნის უფლება დაგჭირდება.
- POST /api/token/ მომხმარებლის სახელითა და პაროლით; სხვა API მოთხოვნებზე Authorization: Token ... header.
- GET /api/tasks/, POST /api/tasks/, GET/PATCH/DELETE /api/tasks/<id>/, GET /api/tasks/?done=true.
- ეს არის ლოკალური სასწავლო პროექტი. Production deployment-მდე გაიარე Engineering-ის უსაფრთხოების გაკვეთილები, HTTPS, საიდუმლოები და static files-ის გამართვა.

