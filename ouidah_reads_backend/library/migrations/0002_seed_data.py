from django.db import migrations


def seed_data(apps, schema_editor):
    Book = apps.get_model("library", "Book")
    Member = apps.get_model("library", "Member")
    Loan = apps.get_model("library", "Loan")

    books = Book.objects.bulk_create([
        Book(title="Things Fall Apart", author="Chinua Achebe"),
        Book(title="Half of a Yellow Sun", author="Chimamanda Ngozi Adichie"),
        Book(title="So Long a Letter", author="Mariama Ba"),
        Book(title="The Joys of Motherhood", author="Buchi Emecheta"),
        Book(title="Houseboy", author="Ferdinand Oyono"),
    ])

    ada = Member.objects.create(name="Ada Obi", email="ada.obi@example.com")
    Member.objects.create(name="Kofi Mensah", email="kofi.mensah@example.com")

    first_book = books[0]
    first_book.available = False
    first_book.save()
    Loan.objects.create(member=ada, book=first_book)


def remove_seed_data(apps, schema_editor):
    Book = apps.get_model("library", "Book")
    Member = apps.get_model("library", "Member")
    titles = [
        "Things Fall Apart",
        "Half of a Yellow Sun",
        "So Long a Letter",
        "The Joys of Motherhood",
        "Houseboy",
    ]
    Book.objects.filter(title__in=titles).delete()
    Member.objects.filter(email__in=["ada.obi@example.com", "kofi.mensah@example.com"]).delete()


class Migration(migrations.Migration):

    dependencies = [
        ("library", "0001_initial"),
    ]

    operations = [
        migrations.RunPython(seed_data, remove_seed_data),
    ]
