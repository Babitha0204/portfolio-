text = input("Enter a string: ")

upper = 0
lower = 0

for char in text:
    if char.isupper():
        upper = upper + 1
    elif char.islower():
        lower = lower + 1

print("Uppercase letters:", upper)
print("Lowercase letters:", lower)