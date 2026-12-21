import json

from django.test import TestCase

from .models import Book, Member


class BorrowBookTests(TestCase):
    def setUp(self):
        self.member = Member.objects.create(name="Test Member", email="test@example.com")
        self.book = Book.objects.create(title="Test Book", author="Test Author", available=False)

    def test_borrow_book_already_on_loan(self):
        response = self.client.post(
            "/api/borrow/",
            data=json.dumps({"member_id": self.member.id, "book_id": self.book.id}),
            content_type="application/json",
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(response.json()["error"], "This book is already on loan")
