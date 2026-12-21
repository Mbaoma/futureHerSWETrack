import json

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt

from .models import Book, Member, Loan


def book_list(request):
    books = list(Book.objects.values())
    return JsonResponse({"books": books})


@csrf_exempt
def borrow_book(request):
    if request.method != "POST":
        return JsonResponse({"error": "Method not allowed"}, status=405)

    data = json.loads(request.body)
    member_id = data.get("member_id")
    book_id = data.get("book_id")

    try:
        member = Member.objects.get(id=member_id)
    except Member.DoesNotExist:
        return JsonResponse({"error": "Member not found"}, status=404)

    try:
        book = Book.objects.get(id=book_id)
    except Book.DoesNotExist:
        return JsonResponse({"error": "Book not found"}, status=404)

    if not book.available:
        return JsonResponse({"error": "This book is already on loan"}, status=400)

    Loan.objects.create(member=member, book=book)
    book.available = False
    book.save()

    return JsonResponse({"message": "Borrowed"}, status=201)
