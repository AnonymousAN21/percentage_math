
def count(percentage, value):
    return (percentage / 100) * value

def main():
    percentage = int(input('percentage : '))
    value = int(input('out of : '))

    print(f"{percentage}% of {value} = {count(percentage, value)}")
main();