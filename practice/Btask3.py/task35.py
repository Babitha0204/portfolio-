numbers = [10, 25, 45, 15, 30]

largest = numbers[0]

for num in numbers:
    if num > largest:
        largest = num

print("Largest number in the list:", largest)