from .database import SessionLocal
from .security import hash_password
from . import models


def main():
    db = SessionLocal()
    try:
        print("Создание приватных пользователей сайта.")
        print("(пароль будет виден на экране при вводе — это нормально для этого скрипта)")
        for i in (1, 2):
            username = input(f"Имя пользователя #{i}: ").strip()
            if not username:
                print("Имя не может быть пустым, пропускаю.")
                continue

            existing = db.query(models.User).filter(models.User.username == username).first()
            if existing:
                print(f"Пользователь '{username}' уже существует, пропускаю.")
                continue

            password = input(f"Пароль для '{username}': ").strip()

            user = models.User(username=username, password_hash=hash_password(password))
            db.add(user)
            db.commit()
            print(f"Создан пользователь '{username}'.")
    finally:
        db.close()


if __name__ == "__main__":
    main()