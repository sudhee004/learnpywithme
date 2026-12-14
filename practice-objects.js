"use strict";

practiceProblems.push(
  {
    id: "read-milk-note",
    lesson: "files",
    kind: "fix",
    title: "Read the milk reminder",
    task: "The next shift sees a file name instead of the shopping list. Keep the line that saves the note. Use read_text() to read the same file and print its contents.",
    starter: `from pathlib import Path
path = Path("milk-note.txt")
path.write_text("Buy 3 milk packets", encoding="utf-8")
note = path.name
print(note)`,
    expected: ["Buy 3 milk packets"],
    hint: 'path.name gives you the file name. Replace it with path.read_text(encoding="utf-8").',
    solution: `from pathlib import Path
path = Path("milk-note.txt")
path.write_text("Buy 3 milk packets", encoding="utf-8")
note = path.read_text(encoding="utf-8")
print(note)`,
    tools: ["read_text", "write_text"]
  },
  {
    id: "revise-tiffin-count",
    lesson: "files",
    kind: "write",
    title: "Update the tiffin count",
    task: "Use Path and write_text() to save “Pack 8 tiffins” in tiffin.txt. Two more orders arrive. Replace the note with “Pack 10 tiffins”. Use read_text() and print the final note. Do all three steps in one run.",
    starter: "",
    expected: ["Pack 10 tiffins"],
    hint: 'Create path = Path("tiffin.txt"). Each call to path.write_text() replaces the old note. Read it after the second call.',
    solution: `from pathlib import Path
path = Path("tiffin.txt")
path.write_text("Pack 8 tiffins", encoding="utf-8")
path.write_text("Pack 10 tiffins", encoding="utf-8")
print(path.read_text(encoding="utf-8"))`,
    tools: ["read_text", "write_text"]
  },
  {
    id: "catch-seat-count",
    lesson: "exceptions",
    kind: "fix",
    title: "Handle a seat count in words",
    task: "The bus booking form stops when someone types “three”. Run the code and read the error name. Fix the except line so the form asks for digits.",
    starter: `entry = "three"
try:
    print(int(entry))
except TypeError:
    print("Enter the number of seats in digits")`,
    expected: ["Enter the number of seats in digits"],
    hint: "The text is the right type for int(), but the word three is not a valid number. Catch ValueError.",
    solution: `entry = "three"
try:
    print(int(entry))
except ValueError:
    print("Enter the number of seats in digits")`,
    tools: ["try", "except"]
  },
  {
    id: "check-token-entries",
    lesson: "exceptions",
    kind: "write",
    title: "Keep the token queue moving",
    task: 'Check the entries ["21", "oops", "23"] in a loop. Use try and except to convert each entry with int(). Print the number if it works. Print “Check token” for a ValueError and carry on.',
    starter: "",
    expected: ["21", "Check token", "23"],
    hint: "Put try and except inside the loop. That way the last entry gets a turn even if the middle one fails.",
    solution: `for entry in ["21", "oops", "23"]:
    try:
        print(int(entry))
    except ValueError:
        print("Check token")`,
    tools: ["try", "except"]
  },
  {
    id: "save-badge-name",
    lesson: "classes",
    kind: "fix",
    title: "Put Asha’s name on her badge",
    task: "The Badge class receives Asha’s name, but the badge has no name to print. Fix __init__ so it saves the name on the new badge.",
    starter: `class Badge:
    def __init__(self, name):
        name = name

badge = Badge("Asha")
print(badge.name)`,
    expected: ["Asha"],
    hint: "Use self.name on the left of the equals sign. Here self means the badge being made.",
    solution: `class Badge:
    def __init__(self, name):
        self.name = name

badge = Badge("Asha")
print(badge.name)`,
    tools: ["class", "__init__"]
  },
  {
    id: "two-tiffin-labels",
    lesson: "classes",
    kind: "write",
    title: "Label two lunch boxes",
    task: "Create a Tiffin class. In __init__, save the dish as self.dish. Make one Tiffin for Idli and another for Poha. Print each box’s dish on a separate line.",
    starter: "",
    expected: ["Idli", "Poha"],
    hint: "Start with def __init__(self, dish): inside the class. Make two separate objects and use .dish to read each label.",
    solution: `class Tiffin:
    def __init__(self, dish):
        self.dish = dish

first = Tiffin("Idli")
second = Tiffin("Poha")
print(first.dish)
print(second.dish)`,
    tools: ["class", "__init__"]
  },
  {
    id: "missing-card-stamp",
    lesson: "methods",
    kind: "fix",
    title: "Count both chai purchases",
    task: "A customer bought chai twice. The stamp method works, but the card shows only one stamp. Fix the second call.",
    starter: `class Card:
    def __init__(self):
        self.stamps = 0

    def stamp(self):
        self.stamps += 1

card = Card()
card.stamp()
card.stamp
print(card.stamps)`,
    expected: ["2"],
    hint: "card.stamp is the method itself. Add () to run it.",
    solution: `class Card:
    def __init__(self):
        self.stamps = 0

    def stamp(self):
        self.stamps += 1

card = Card()
card.stamp()
card.stamp()
print(card.stamps)`,
    tools: ["class", "method"]
  },
  {
    id: "fill-idli-tray",
    lesson: "methods",
    kind: "write",
    title: "Fill the idli tray",
    task: "Create a Tray class that starts with self.count set to 0. Give it an add(self, plates) method that increases the count. Add 3 plates, then 2 more to the same tray. Print the final count.",
    starter: "",
    expected: ["5"],
    hint: "Inside add, use self.count += plates. Call tray.add(3) and tray.add(2) before printing tray.count.",
    solution: `class Tray:
    def __init__(self):
        self.count = 0

    def add(self, plates):
        self.count += plates

tray = Tray()
tray.add(3)
tray.add(2)
print(tray.count)`,
    tools: ["class", "method"]
  },
  {
    id: "reuse-dosa-price",
    lesson: "inheritance",
    kind: "fix",
    title: "Use the new dosa price",
    task: "A dosa now costs Rs 50. The Takeaway class still uses the old price of Rs 40. Use super() to get the price from Order and add Rs 5 for packing.",
    starter: `class Order:
    def total(self):
        return 50

class Takeaway(Order):
    def total(self):
        return 40 + 5

print(Takeaway().total())`,
    expected: ["55"],
    hint: "Replace 40 with super().total(). This calls the method on Order.",
    solution: `class Order:
    def total(self):
        return 50

class Takeaway(Order):
    def total(self):
        return super().total() + 5

print(Takeaway().total())`,
    tools: ["inheritance", "super"]
  },
  {
    id: "parcel-express-charge",
    lesson: "inheritance",
    kind: "write",
    title: "Price an express parcel",
    task: "Write a Parcel class whose fee() returns 60. Make Express inherit from Parcel. Its fee() should use super() to add Rs 25 to the regular fee. Print the regular fee, then the express fee.",
    starter: "",
    expected: ["60", "85"],
    hint: "Use class Express(Parcel): and give it a fee(self) method. Add 25 to super().fee().",
    solution: `class Parcel:
    def fee(self):
        return 60

class Express(Parcel):
    def fee(self):
        return super().fee() + 25

print(Parcel().fee())
print(Express().fee())`,
    tools: ["inheritance", "super"]
  },
  {
    id: "wallet-exact-payment",
    lesson: "encapsulation",
    kind: "fix",
    title: "Use the last Rs 25",
    task: "The Wallet class keeps the payment rule inside pay(). It refuses a Rs 25 payment even though the balance is exactly Rs 25. Fix the if check. Keep rejecting zero, negative amounts and amounts above the balance.",
    starter: `class Wallet:
    def __init__(self):
        self._balance = 25

    def pay(self, amount):
        if 0 < amount < self._balance:
            self._balance -= amount
        return self._balance

wallet = Wallet()
print(wallet.pay(25))
print(wallet.pay(5))`,
    expected: ["0", "0"],
    hint: "Keep 0 < amount. Allow an amount equal to the balance by using <= for the second check.",
    solution: `class Wallet:
    def __init__(self):
        self._balance = 25

    def pay(self, amount):
        if 0 < amount <= self._balance:
            self._balance -= amount
        return self._balance

wallet = Wallet()
print(wallet.pay(25))
print(wallet.pay(5))`,
    tools: ["class", "if"]
  },
  {
    id: "matinee-seat-limit",
    lesson: "encapsulation",
    kind: "write",
    title: "Avoid booking the same seat twice",
    task: "A cinema Show has 4 seats left. Keep the count in self._seats. In book(self, count), use if to accept only positive bookings that fit. Return the seats left each time. Try booking 3 seats, then 2, then 1. Print each result.",
    starter: "",
    expected: ["1", "1", "0"],
    hint: "Set self._seats in __init__. Inside book, subtract only if 0 < count <= self._seats. Keep return outside the if.",
    solution: `class Show:
    def __init__(self):
        self._seats = 4

    def book(self, count):
        if 0 < count <= self._seats:
            self._seats -= count
        return self._seats

show = Show()
print(show.book(3))
print(show.book(2))
print(show.book(1))`,
    tools: ["class", "if"]
  },
  {
    id: "upi-slip-method",
    lesson: "polymorphism",
    kind: "fix",
    title: "Print the UPI slip too",
    task: "The counter calls receipt() on each payment. Cash works, but UPI stops the loop. Rename the method in the UPI class so the same line can print both slips.",
    starter: `class Cash:
    def receipt(self):
        return "Cash received"

class UPI:
    def slip(self):
        return "UPI received"

for payment in [Cash(), UPI()]:
    print(payment.receipt())`,
    expected: ["Cash received", "UPI received"],
    hint: "Both classes need a method called receipt. They can still return different messages.",
    solution: `class Cash:
    def receipt(self):
        return "Cash received"

class UPI:
    def receipt(self):
        return "UPI received"

for payment in [Cash(), UPI()]:
    print(payment.receipt())`,
    tools: ["class", "method"]
  },
  {
    id: "compare-ride-fares",
    lesson: "polymorphism",
    kind: "write",
    title: "Compare a bus and an auto",
    task: "Write a Bus class and an Auto class. Give each a fare() method. The bus fare is Rs 15 and the auto fare is Rs 70. Loop over one Bus and one Auto. Use the same method call to print each fare as a number.",
    starter: "",
    expected: ["15", "70"],
    hint: "Use for ride in [Bus(), Auto()]: followed by print(ride.fare()). Python picks the method that belongs to each ride.",
    solution: `class Bus:
    def fare(self):
        return 15

class Auto:
    def fare(self):
        return 70

for ride in [Bus(), Auto()]:
    print(ride.fare())`,
    tools: ["class", "method"]
  },
  {
    id: "brew-filter-coffee",
    lesson: "abstraction",
    kind: "fix",
    title: "Make the filter coffee",
    task: "Drink sets a rule with @abstractmethod. Coffee supplies the brew() method. The counter tries to make a Drink and gets a TypeError. Change the line that makes the cup.",
    starter: `from abc import ABC, abstractmethod

class Drink(ABC):
    @abstractmethod
    def brew(self):
        pass

class Coffee(Drink):
    def brew(self):
        return "Filter coffee ready"

cup = Drink()
print(cup.brew())`,
    expected: ["Filter coffee ready"],
    hint: "Make a Coffee() object. It has its own version of brew(), so Python can create it.",
    solution: `from abc import ABC, abstractmethod

class Drink(ABC):
    @abstractmethod
    def brew(self):
        pass

class Coffee(Drink):
    def brew(self):
        return "Filter coffee ready"

cup = Coffee()
print(cup.brew())`,
    tools: ["abstractmethod"]
  },
  {
    id: "prepare-a-snack",
    lesson: "abstraction",
    kind: "write",
    title: "Give every snack a prepare step",
    task: "Use ABC and @abstractmethod to give Snack a required prepare() method. Make Dosa inherit from Snack. Its prepare() method returns “Dosa ready”. Create a Dosa and print the result of prepare().",
    starter: "",
    expected: ["Dosa ready"],
    hint: "Import ABC and abstractmethod from abc. Put @abstractmethod above prepare(self) in Snack. Use pass there and return the message in Dosa.",
    solution: `from abc import ABC, abstractmethod

class Snack(ABC):
    @abstractmethod
    def prepare(self):
        pass

class Dosa(Snack):
    def prepare(self):
        return "Dosa ready"

print(Dosa().prepare())`,
    tools: ["abstractmethod"]
  },
  {
    id: "match-token-display",
    lesson: "interfaces",
    kind: "fix",
    title: "Connect the new token board",
    task: "The Display protocol describes a show() method that takes one token number. The new Board asks for an extra value. Fix Board.show so announce() can call it with just the token. Keep Display and announce unchanged.",
    starter: `from typing import Protocol

class Display(Protocol):
    def show(self, token: int) -> str: ...

class Board:
    def show(self, token: int, desk: str) -> str:
        return f"Token {token}"

def announce(screen: Display):
    print(screen.show(18))

announce(Board())`,
    expected: ["Token 18"],
    hint: "Compare the two lines that start with def show. Remove the extra desk argument from Board.show.",
    solution: `from typing import Protocol

class Display(Protocol):
    def show(self, token: int) -> str: ...

class Board:
    def show(self, token: int) -> str:
        return f"Token {token}"

def announce(screen: Display):
    print(screen.show(18))

announce(Board())`,
    tools: ["Protocol"]
  },
  {
    id: "platform-announcement",
    lesson: "interfaces",
    kind: "write",
    title: "Announce a platform number",
    task: "Use Protocol to describe a Display with show(self, platform: int) -> str. Give StationBoard a matching method that returns the word Platform followed by the number. In announce(screen: Display), print screen.show(3). Call announce with a StationBoard.",
    starter: "",
    expected: ["Platform 3"],
    hint: 'Import Protocol from typing. Use class Display(Protocol): and end its show line with three dots. StationBoard can stand on its own. Return f"Platform {platform}" from its method.',
    solution: `from typing import Protocol

class Display(Protocol):
    def show(self, platform: int) -> str: ...

class StationBoard:
    def show(self, platform: int) -> str:
        return f"Platform {platform}"

def announce(screen: Display):
    print(screen.show(3))

announce(StationBoard())`,
    tools: ["Protocol"]
  }
);
