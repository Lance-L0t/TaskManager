import bcrypt


def hashPassword(password):
    salt = bcrypt.gensalt()
    hash = bcrypt.hashpw(password, salt)

    return hash


def verifyPassword(password, hash):
    if bcrypt.checkpw(password, hash):
        return True
    return False
