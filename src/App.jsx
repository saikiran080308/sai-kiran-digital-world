import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Globe,
  Mail,
  Phone,
  Menu,
  X,
  ExternalLink,
  Palette,
  Copy,
  Check,
  Zap,
  Gem,
  ShieldCheck,
  Headset,
} from "lucide-react";

/* =========================================================
   PROJECT SOURCE CODES
   ========================================================= */

// HTML Birthday Wishes Project
const htmlSourceCode = String.raw`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Happy Birthday!</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            font-family: 'Arial', sans-serif;
            overflow: hidden;
        }

        .container {
            text-align: center;
            padding: 40px;
            animation: fadeIn 2s ease-in;
        }

        .birthday-card {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 30px;
            padding: 50px 60px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            max-width: 500px;
            margin: 0 auto;
            position: relative;
            transform: scale(1);
            transition: transform 0.3s ease;
        }

        .birthday-card:hover {
            transform: scale(1.02);
        }

        .cake-emoji {
            font-size: 80px;
            display: block;
            margin-bottom: 20px;
            animation: bounce 2s infinite;
        }

        h1 {
            color: #764ba2;
            font-size: 2.5rem;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
        }

        .birthday-text {
            color: #667eea;
            font-size: 1.2rem;
            margin: 15px 0;
            line-height: 1.6;
        }

        .name {
            font-size: 2rem;
            font-weight: bold;
            background: linear-gradient(135deg, #667eea, #764ba2);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .message {
            color: #555;
            font-size: 1rem;
            margin: 20px 0;
            line-height: 1.8;
        }

        .btn {
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            border: none;
            padding: 15px 40px;
            border-radius: 50px;
            font-size: 1.1rem;
            cursor: pointer;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
        }

        .balloons {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
        }

        .balloon {
            position: absolute;
            font-size: 40px;
            animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
            0%, 100% { transform: translateY(100vh) rotate(0deg); }
            50% { transform: translateY(-10vh) rotate(180deg); }
        }

        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes sparkle {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.5); }
        }

        .sparkle {
            position: absolute;
            font-size: 20px;
            animation: sparkle 1.5s ease-in-out infinite;
        }

        .confetti {
            position: fixed;
            width: 10px;
            height: 10px;
            animation: confettiFall 3s linear infinite;
        }

        @keyframes confettiFall {
            0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }

        @media (max-width: 600px) {
            .birthday-card {
                padding: 30px 20px;
                margin: 20px;
            }

            h1 {
                font-size: 2rem;
            }

            .cake-emoji {
                font-size: 60px;
            }
        }
    </style>
</head>
<body>
    <!-- Confetti Container -->
    <div id="confettiContainer"></div>

    <!-- Balloons -->
    <div class="balloons">
        <div class="balloon" style="left: 10%; animation-delay: 0s;">🎈</div>
        <div class="balloon" style="left: 30%; animation-delay: 1s;">🎈</div>
        <div class="balloon" style="left: 50%; animation-delay: 2s;">🎈</div>
        <div class="balloon" style="left: 70%; animation-delay: 0.5s;">🎈</div>
        <div class="balloon" style="left: 90%; animation-delay: 1.5s;">🎈</div>
    </div>

    <!-- Main Content -->
    <div class="container">
        <div class="birthday-card">
            <span class="cake-emoji">🎂</span>
            <h1>Happy Birthday!</h1>
            <p class="birthday-text">🎉 Wishing you a day filled with</p>
            <p class="birthday-text">joy, laughter, and endless happiness! 🎉</p>
            <p class="name">🌟 Sai Kiran 🌟</p>
            <p class="message">
                May your day be as special as you are.<br>
                Here's to another year of amazing memories!<br>
                🥳 🎈 🎁
            </p>
            <button class="btn" onclick="celebrate()">
                🎊 Celebrate!
            </button>
        </div>
    </div>

    <script>
        // Confetti Effect
        function createConfetti() {
            const container = document.getElementById('confettiContainer');
            const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bff', '#ff9f43'];

            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 3 + 's';
                confetti.style.width = Math.random() * 8 + 4 + 'px';
                confetti.style.height = Math.random() * 8 + 4 + 'px';
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
                container.appendChild(confetti);
            }
        }

        function celebrate() {
            // Create more confetti on click
            const container = document.getElementById('confettiContainer');
            const colors = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#ff6bff', '#ff9f43', '#ff4757', '#2ed573'];

            for (let i = 0; i < 30; i++) {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 2 + 's';
                confetti.style.width = Math.random() * 10 + 5 + 'px';
                confetti.style.height = Math.random() * 10 + 5 + 'px';
                confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
                container.appendChild(confetti);
            }

            // Show alert with birthday message
            alert('🎉🎂 Happy Birthday! Wishing you all the best! 🎂🎉');
        }

        // Initialize confetti
        createConfetti();
    </script>
</body>
</html>`;

// C Student Management System
const cSourceCode = String.raw`#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX 100

struct Student {
    int id;
    char name[50];
    int age;
    char course[50];
    float marks;
};

struct Student students[MAX];
int count = 0;

/* Add Student */
void addStudent() {
    if (count >= MAX) {
        printf("\nStudent limit reached!\n");
        return;
    }

    printf("\nEnter Student ID: ");
    scanf("%d", &students[count].id);

    printf("Enter Name: ");
    scanf(" %[^\n]", students[count].name);

    printf("Enter Age: ");
    scanf("%d", &students[count].age);

    printf("Enter Course: ");
    scanf(" %[^\n]", students[count].course);

    printf("Enter Marks: ");
    scanf("%f", &students[count].marks);

    count++;

    printf("\nStudent added successfully!\n");
}

/* Display Students */
void displayStudents() {
    int i;

    if (count == 0) {
        printf("\nNo student records found!\n");
        return;
    }

    printf("\n========== STUDENT RECORDS ==========\n");

    for (i = 0; i < count; i++) {
        printf("\nStudent %d\n", i + 1);
        printf("-----------------------------\n");
        printf("ID     : %d\n", students[i].id);
        printf("Name   : %s\n", students[i].name);
        printf("Age    : %d\n", students[i].age);
        printf("Course : %s\n", students[i].course);
        printf("Marks  : %.2f\n", students[i].marks);
    }
}

/* Search Student */
void searchStudent() {
    int id, i, found = 0;

    printf("\nEnter Student ID to search: ");
    scanf("%d", &id);

    for (i = 0; i < count; i++) {
        if (students[i].id == id) {
            printf("\nStudent Found!\n");
            printf("-----------------------------\n");
            printf("ID     : %d\n", students[i].id);
            printf("Name   : %s\n", students[i].name);
            printf("Age    : %d\n", students[i].age);
            printf("Course : %s\n", students[i].course);
            printf("Marks  : %.2f\n", students[i].marks);

            found = 1;
            break;
        }
    }

    if (!found) {
        printf("\nStudent not found!\n");
    }
}

/* Update Student */
void updateStudent() {
    int id, i, found = 0;

    printf("\nEnter Student ID to update: ");
    scanf("%d", &id);

    for (i = 0; i < count; i++) {
        if (students[i].id == id) {

            printf("\nEnter New Name: ");
            scanf(" %[^\n]", students[i].name);

            printf("Enter New Age: ");
            scanf("%d", &students[i].age);

            printf("Enter New Course: ");
            scanf(" %[^\n]", students[i].course);

            printf("Enter New Marks: ");
            scanf("%f", &students[i].marks);

            printf("\nStudent updated successfully!\n");

            found = 1;
            break;
        }
    }

    if (!found) {
        printf("\nStudent not found!\n");
    }
}

/* Delete Student */
void deleteStudent() {
    int id, i, j, found = 0;

    printf("\nEnter Student ID to delete: ");
    scanf("%d", &id);

    for (i = 0; i < count; i++) {
        if (students[i].id == id) {

            for (j = i; j < count - 1; j++) {
                students[j] = students[j + 1];
            }

            count--;

            printf("\nStudent deleted successfully!\n");

            found = 1;
            break;
        }
    }

    if (!found) {
        printf("\nStudent not found!\n");
    }
}

/* Save Students to File */
void saveStudents() {
    FILE *file;
    int i;

    file = fopen("students.txt", "w");

    if (file == NULL) {
        printf("\nUnable to open file!\n");
        return;
    }

    for (i = 0; i < count; i++) {
        fprintf(file, "%d|%s|%d|%s|%.2f\n",
                students[i].id,
                students[i].name,
                students[i].age,
                students[i].course,
                students[i].marks);
    }

    fclose(file);

    printf("\nRecords saved successfully!\n");
}

/* Load Students from File */
void loadStudents() {
    FILE *file;

    file = fopen("students.txt", "r");

    if (file == NULL) {
        return;
    }

    while (count < MAX &&
           fscanf(file, "%d|%49[^|]|%d|%49[^|]|%f\n",
                  &students[count].id,
                  students[count].name,
                  &students[count].age,
                  students[count].course,
                  &students[count].marks) == 5) {
        count++;
    }

    fclose(file);
}

/* Main Function */
int main() {
    int choice;

    loadStudents();

    while (1) {

        printf("\n\n=====================================\n");
        printf("   STUDENT RECORD MANAGEMENT SYSTEM\n");
        printf("=====================================\n");
        printf("1. Add Student\n");
        printf("2. Display Students\n");
        printf("3. Search Student\n");
        printf("4. Update Student\n");
        printf("5. Delete Student\n");
        printf("6. Save Records\n");
        printf("7. Exit\n");
        printf("=====================================\n");

        printf("Enter your choice: ");
        scanf("%d", &choice);

        switch (choice) {

            case 1:
                addStudent();
                break;

            case 2:
                displayStudents();
                break;

            case 3:
                searchStudent();
                break;

            case 4:
                updateStudent();
                break;

            case 5:
                deleteStudent();
                break;

            case 6:
                saveStudents();
                break;

            case 7:
                saveStudents();
                printf("\nThank you for using the system!\n");
                return 0;

            default:
                printf("\nInvalid choice! Please try again.\n");
        }
    }

    return 0;
}`;

// Python Expense Tracker
const expenseSourceCode = String.raw`import json
import os

FILE_NAME = "expenses.json"


def load_data():
    if os.path.exists(FILE_NAME):
        try:
            with open(FILE_NAME, "r") as file:
                return json.load(file)
        except:
            return []

    return []


def save_data(data):
    with open(FILE_NAME, "w") as file:
        json.dump(data, file, indent=4)


def add_transaction(data):
    print("\n========== ADD TRANSACTION ==========")

    transaction_type = input("Type (income/expense): ").strip().lower()

    if transaction_type not in ["income", "expense"]:
        print("❌ Invalid type! Use income or expense.")
        return

    description = input("Description: ").strip()

    try:
        amount = float(input("Amount: ₹"))
    except ValueError:
        print("❌ Please enter a valid amount.")
        return

    category = input("Category: ").strip()

    transaction = {
        "type": transaction_type,
        "description": description,
        "amount": amount,
        "category": category
    }

    data.append(transaction)
    save_data(data)

    print("\n✅ Transaction added successfully!")


def show_transactions(data):
    print("\n========== TRANSACTIONS ==========")

    if not data:
        print("No transactions found.")
        return

    for i, transaction in enumerate(data, start=1):
        sign = "+" if transaction["type"] == "income" else "-"

        print(
            f"{i}. {transaction['description']} | "
            f"{transaction['category']} | "
            f"{sign}₹{transaction['amount']:.2f}"
        )


def show_summary(data):
    total_income = 0
    total_expense = 0

    for transaction in data:
        if transaction["type"] == "income":
            total_income += transaction["amount"]
        else:
            total_expense += transaction["amount"]

    balance = total_income - total_expense

    print("\n========== FINANCIAL SUMMARY ==========")
    print(f"Total Income   : ₹{total_income:.2f}")
    print(f"Total Expenses : ₹{total_expense:.2f}")
    print(f"Balance        : ₹{balance:.2f}")


def delete_transaction(data):
    show_transactions(data)

    if not data:
        return

    try:
        number = int(input("\nEnter transaction number to delete: "))
    except ValueError:
        print("❌ Invalid number.")
        return

    if 1 <= number <= len(data):
        removed = data.pop(number - 1)
        save_data(data)

        print(
            f"\n🗑️ Deleted: "
            f"{removed['description']} - ₹{removed['amount']:.2f}"
        )
    else:
        print("❌ Transaction not found.")


def search_transactions(data):
    keyword = input("\nEnter description/category to search: ").strip().lower()

    results = []

    for transaction in data:
        if (
            keyword in transaction["description"].lower()
            or keyword in transaction["category"].lower()
        ):
            results.append(transaction)

    print("\n========== SEARCH RESULTS ==========")

    if not results:
        print("No matching transactions found.")
        return

    for i, transaction in enumerate(results, start=1):
        sign = "+" if transaction["type"] == "income" else "-"

        print(
            f"{i}. {transaction['description']} | "
            f"{transaction['category']} | "
            f"{sign}₹{transaction['amount']:.2f}"
        )


def main():
    data = load_data()

    while True:

        print("\n")
        print("==========================================")
        print("          PERSONAL EXPENSE TRACKER")
        print("==========================================")
        print("1. Add Transaction")
        print("2. View Transactions")
        print("3. Financial Summary")
        print("4. Search Transactions")
        print("5. Delete Transaction")
        print("6. Exit")
        print("==========================================")

        choice = input("Enter your choice: ")

        if choice == "1":
            add_transaction(data)

        elif choice == "2":
            show_transactions(data)

        elif choice == "3":
            show_summary(data)

        elif choice == "4":
            search_transactions(data)

        elif choice == "5":
            delete_transaction(data)

        elif choice == "6":
            save_data(data)
            print("\n👋 Thank you for using Personal Expense Tracker!")
            break

        else:
            print("\n❌ Invalid choice! Please try again.")


if __name__ == "__main__":
    main()`;

/* =========================================================
   MAIN APP
   ========================================================= */

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHTMLCode, setShowHTMLCode] = useState(false);
  const [showCCode, setShowCCode] = useState(false);
  const [showExpenseCode, setShowExpenseCode] = useState(false);
  const cameraVideoRef = useRef(null);
  const [cameraStream, setCameraStream] = useState(null);
  const [cameraStatus, setCameraStatus] = useState("idle");

  const startCameraPreview = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraStatus("unavailable");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user" },
        audio: false,
      });
      setCameraStream(stream);
      setCameraStatus("active");
    } catch (error) {
      console.info("Camera permission was not granted:", error);
      setCameraStatus("denied");
    }
  };

  const stopCameraPreview = () => {
    cameraStream?.getTracks().forEach((track) => track.stop());
    setCameraStream(null);
    setCameraStatus("closed");
  };

  useEffect(() => {
    if (cameraVideoRef.current && cameraStream) {
      cameraVideoRef.current.srcObject = cameraStream;
    }
    return () => {
      cameraStream?.getTracks().forEach((track) => track.stop());
    };
  }, [cameraStream]);

  const navItems = [
    "Home",
    "About",
    "Services",
    "Skills",
    "Projects",
    "Contact",
  ];

  const skills = [
    { name: "HTML", type: "Frontend", symbol: "</>" },
    { name: "CSS", type: "Frontend", symbol: "#" },
    { name: "JavaScript", type: "Programming", symbol: "JS" },
    { name: "React", type: "Frontend", symbol: "⚛" },
    { name: "Python", type: "Programming", symbol: "Py" },
    { name: "Java", type: "Programming", symbol: "Ja" },
    { name: "C", type: "Programming", symbol: "C" },
    { name: "SQL", type: "Database", symbol: "DB" },
  ];

  return (
    <div className="min-h-screen bg-[#080808] text-white">

      {cameraStatus !== "closed" && (
        <aside className="fixed bottom-4 right-4 z-[80] w-64 overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#090d12]/95 p-3 shadow-2xl sm:bottom-6 sm:right-6 sm:w-72" aria-label="Camera sharing controls">
          {cameraStatus === "active" && cameraStream ? (
            <>
              <div className="mb-2 flex items-center justify-between gap-2 px-1">
                <span className="flex items-center gap-2 text-xs font-medium text-cyan-200"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Camera preview active</span>
                <button type="button" onClick={stopCameraPreview} className="rounded-md px-2 py-1 text-xs text-white/80 hover:bg-white/10 hover:text-white" aria-label="Stop camera">Stop</button>
              </div>
              <video ref={cameraVideoRef} autoPlay muted playsInline className="aspect-video w-full rounded-xl bg-black object-cover" />
              <p className="mt-2 text-[11px] text-white/60">This is a local preview only. Remote sharing is not enabled yet.</p>
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-white">Camera access</p>
              <p className="mt-1 text-xs leading-relaxed text-white/70">Your camera will stay off unless you choose to start it. This preview is not sent to the website owner.</p>
              {cameraStatus === "denied" && <p className="mt-2 text-xs text-amber-200" role="status">Camera permission was not granted. Check your browser’s site settings.</p>}
              {cameraStatus === "unavailable" && <p className="mt-2 text-xs text-amber-200" role="status">Camera access is not available in this browser.</p>}
              <button type="button" onClick={startCameraPreview} className="mt-3 w-full rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-black transition hover:bg-cyan-300">Start camera preview</button>
              <button type="button" onClick={() => setCameraStatus("closed")} className="mt-2 w-full rounded-xl border border-white/15 px-4 py-2 text-xs text-white/70 hover:bg-white/5">Not now</button>
            </>
          )}
        </aside>
      )}

      {/* ================= NAVBAR ================= */}

      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="text-xl font-bold tracking-tight"
          >
            <img src="/icons/sk-logo-96.png" alt="" width="40" height="40" className="mr-2 inline-block h-10 w-10 align-middle" />
            Sai Kiran Digital World
            <span className="text-cyan-400">.</span>
          </a>

          {/* Desktop Navigation */}

          <div className="hidden gap-8 text-sm text-gray-300 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition hover:text-cyan-400"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 md:hidden"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>

        {/* Mobile Navigation */}

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="border-t border-white/10 bg-black/95 md:hidden"
          >
            <div className="flex flex-col px-6 py-4">

              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-white/5 py-4 text-sm text-gray-300 hover:text-cyan-400"
                >
                  {item}
                </a>
              ))}

            </div>
          </motion.div>
        )}

      </nav>

      {/* ================= HERO ================= */}

      <main
        id="home"
        className="relative flex min-h-screen items-center overflow-hidden"
      >

        <div className="pointer-events-none absolute inset-0">

          <div className="absolute left-1/2 top-[-180px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

          <div className="absolute -left-40 top-1/2 h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[120px]" />

          <div className="absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[120px]" />

        </div>

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <img
          src="/skdw-laptop-transparent.svg"
          alt="A modern digital workspace with a laptop, code and analytics panels in black and orange"
          className="pointer-events-none absolute right-[2%] top-1/2 z-0 hidden w-[48%] max-w-[700px] -translate-y-1/2 object-contain lg:block"
        />

        <section className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-20 pt-32">

          <div className="max-w-5xl">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-gray-300 backdrop-blur-xl"
            >
              <span className="relative flex h-2.5 w-2.5">

                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-400" />

              </span>

              Available for creative projects

            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="text-6xl font-black leading-[0.95] tracking-[-0.05em] sm:text-7xl md:text-8xl lg:text-9xl"
            >

              I build

              <br />

              <span className="bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
                digital
              </span>

              <br />

              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                experiences.
              </span>

            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-10 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg"
            >
              I'm Sai — a developer focused on building modern websites,
              interactive React applications and digital experiences that
              combine clean engineering with strong visual design.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="mt-10 flex flex-wrap gap-4"
            >

              <a
                href="#projects"
                className="group flex items-center gap-3 rounded-full bg-white px-7 py-3.5 font-semibold text-black transition hover:-translate-y-1"
              >
                Explore my work

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />

              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/10 bg-white/[0.03] px-7 py-3.5 font-semibold transition hover:-translate-y-1 hover:border-cyan-400/30"
              >
                Let's talk
              </a>

            </motion.div>

            <div className="mt-16 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs uppercase tracking-[0.2em] text-gray-600">

              <span>React</span>
              <span>•</span>
              <span>JavaScript</span>
              <span>•</span>
              <span>Python</span>
              <span>•</span>
              <span>C</span>
              <span>•</span>
              <span>UI / UX</span>

            </div>

          </div>

        </section>

        <div className="skdw-feature-strip relative z-10 mx-auto grid w-full max-w-6xl grid-cols-2 gap-5 border-t border-white/10 px-6 py-7 sm:grid-cols-4 lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2">
          <div className="skdw-feature-item flex items-center gap-3"><Zap size={25} /><span>Fast Performance</span></div>
          <div className="skdw-feature-item flex items-center gap-3"><Gem size={25} /><span>Modern Design</span></div>
          <div className="skdw-feature-item flex items-center gap-3"><ShieldCheck size={25} /><span>Trusted &amp; Secure</span></div>
          <div className="skdw-feature-item flex items-center gap-3"><Headset size={25} /><span>24/7 Support</span></div>
        </div>

      </main>

      {/* ================= ABOUT ================= */}

      <section
        id="about"
        className="relative overflow-hidden border-t border-white/10 bg-[#0b0b0b]"
      >
        <div className="pointer-events-none absolute -left-40 top-24 h-96 w-96 rounded-full bg-[#ff8a24]/[0.07] blur-[120px]" />
        <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-white/[0.025] blur-[110px]" />

        <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:py-32">
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-[#ff8a24]">
              <span className="h-px w-8 bg-[#ff8a24]" />
              About Me
            </p>
            <h2 className="text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
              The person behind
              <span className="block text-[#ff8a24]">the digital work.</span>
            </h2>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              I'm Sai Kiran, a developer who enjoys bringing technology and design together.
              I build modern websites and applications with a focus on clear experiences,
              thoughtful details and useful functionality.
            </p>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-5 rounded-[2rem] bg-[#ff8a24]/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#171717] p-3 shadow-2xl shadow-black/50">
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.25rem] bg-[#222]">
                  <img
                    src="/sai kiran.png"
                    alt="Portrait of Sai Kiran"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5">
                    <p className="text-2xl font-bold text-white">Sai Kiran<span className="text-[#ff8a24]">.</span></p>
                    <p className="mt-1 text-sm text-white/70">Developer · Designer · Creator</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-3 rounded-2xl border border-[#ff8a24]/30 bg-[#171717] px-5 py-3 shadow-xl sm:-right-6">
                <p className="text-xs uppercase tracking-[0.2em] text-white/45">My mindset</p>
                <p className="mt-1 text-sm font-semibold text-white">Build. Learn. Improve.<span className="text-[#ff8a24]">↗</span></p>
              </div>
            </div>

            <div>
              <div className="max-w-2xl">
                <h3 className="text-2xl font-semibold leading-snug text-white sm:text-3xl">
                  Turning a good idea into a digital experience people enjoy using.
                </h3>
                <p className="mt-5 leading-8 text-white/55">
                  I care about the full experience — from how a page looks and feels
                  to how smoothly it works. My approach is to keep things simple,
                  write clean and maintainable code, and keep learning as technology evolves.
                </p>
              </div>

              <div className="mt-9 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-[#ff8a24]/40">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff8a24]/10 text-lg text-[#ff8a24]">✦</span>
                  <h4 className="font-semibold text-white">Thoughtful design</h4>
                  <p className="mt-2 text-sm leading-6 text-white/45">Clean layouts with attention to the little details.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-[#ff8a24]/40">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff8a24]/10 text-lg text-[#ff8a24]">⌘</span>
                  <h4 className="font-semibold text-white">Purposeful code</h4>
                  <p className="mt-2 text-sm leading-6 text-white/45">Useful, responsive and maintainable experiences.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-[#ff8a24]/40">
                  <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#ff8a24]/10 text-lg text-[#ff8a24]">↗</span>
                  <h4 className="font-semibold text-white">Always learning</h4>
                  <p className="mt-2 text-sm leading-6 text-white/45">Exploring new tools and improving with every build.</p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <StatCard number="08+" text="Technologies" />
                <StatCard number="04" text="Projects" />
                <StatCard number="∞" text="Ideas to explore" />
                <StatCard number="24/7" text="Learning mindset" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section
        id="services"
        className="skdw-services relative overflow-hidden border-t border-white/10"
      >
        <div className="skdw-services-glow pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-6 py-28 sm:py-32">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-orange-400">
                Services / What I do
              </p>
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                Ideas into <span className="text-orange-400">digital reality.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                From the first sketch to the final line of code, I create useful,
                polished digital experiences built around real needs.
              </p>
            </div>
            <a
              href="#contact"
              className="inline-flex w-fit items-center gap-3 rounded-full border border-orange-400/50 bg-orange-400 px-6 py-3.5 font-semibold text-black shadow-[0_10px_35px_rgba(255,138,36,0.18)] transition hover:-translate-y-1 hover:bg-orange-300"
            >
              Discuss a project <ArrowRight size={18} />
            </a>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            <ServiceCard
              icon={<Globe size={25} />}
              title="Web Development"
              text="Responsive, fast and accessible websites built with modern frontend tools and React."
            />
            <ServiceCard
              icon={<Code2 size={25} />}
              title="Application Development"
              text="Practical applications and programming projects using Python, Java and C."
            />
            <ServiceCard
              icon={<Palette size={25} />}
              title="UI / UX Design"
              text="Clean layouts, thoughtful interactions and visual systems that make products easy to use."
            />
            <ServiceCard
              icon={<Zap size={25} />}
              title="Creative Solutions"
              text="Turning ideas into clear digital concepts, useful features and well-crafted experiences."
            />
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-sm text-gray-500">
            <span className="font-semibold uppercase tracking-[0.2em] text-gray-400">My approach</span>
            <span>01 / Understand</span>
            <span>02 / Design</span>
            <span>03 / Build</span>
            <span>04 / Refine</span>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}

      <section
        id="skills"
        className="skdw-skills relative overflow-hidden border-t border-white/10"
      >
        <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-orange-500/[0.07] blur-[110px]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-orange-500/[0.04] blur-[100px]" />

        <div className="relative mx-auto max-w-6xl px-6 py-28 sm:py-32">
          <div className="flex flex-col gap-8 border-b border-white/10 pb-12 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
                Skills / Technologies
              </p>
              <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                The tools behind{" "}
                <span className="text-orange-400">the work.</span>
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
                A growing toolkit for building responsive interfaces, writing
                software and working with data. These are the technologies I
                use while learning, experimenting and creating projects.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-orange-400/20 bg-orange-400/[0.06] px-5 py-4">
              <span className="text-4xl font-black tracking-tight text-orange-400">08</span>
              <span className="text-xs font-semibold uppercase leading-5 tracking-[0.18em] text-gray-300">
                Technologies<br />in my toolkit
              </span>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.045, duration: 0.45 }}
                whileHover={{ y: -7 }}
                className="skdw-skill-card group relative overflow-hidden rounded-2xl border border-white/10 bg-[#171717] p-6 transition duration-300"
              >
                <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-orange-400/[0.07] blur-2xl transition group-hover:bg-orange-400/[0.16]" />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-400/25 bg-orange-400/10 text-xl font-black text-orange-400 shadow-[0_8px_24px_rgba(255,138,36,0.08)]">
                    {skill.symbol}
                  </div>
                  <span className="font-mono text-xs tracking-widest text-white/30">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="relative mt-8">
                  <h3 className="text-xl font-bold text-white">{skill.name}</h3>
                  <p className="mt-2 text-sm font-medium text-gray-400">{skill.type}</p>
                </div>

                <div className="relative mt-7 flex items-center gap-2 border-t border-white/10 pt-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-500">
                    Part of my toolkit
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm leading-6 text-gray-400">
              Always exploring, practising and adding new skills through hands-on projects.
            </p>
            <a
              href="#projects"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-orange-400 transition hover:gap-3 hover:text-orange-300"
            >
              See these skills in action <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}

      <section id="projects" className="relative border-t border-white/10">
        <div className="mx-auto max-w-6xl px-6 py-32">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-400">Selected concepts</p>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h2 className="text-4xl font-bold sm:text-5xl md:text-6xl">
                Ideas shaped into<span className="text-gray-500"> digital products.</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-gray-400">
                A collection of concept projects exploring useful interfaces, thoughtful user journeys and modern frontend development.
              </p>
            </div>
            <span className="w-fit rounded-full border border-orange-400/25 bg-orange-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
              04 concept projects
            </span>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <ProjectCard number="01" category="E-commerce experience" visual="commerce" title="Orbit Commerce"
              description="A modern storefront concept focused on product discovery, clean product details and a frictionless shopping journey."
              tags={["React", "JavaScript", "Responsive UI", "CSS"]} />
            <ProjectCard number="02" category="Analytics dashboard" visual="analytics" title="PulseBoard"
              description="A dashboard concept that brings key performance indicators, activity trends and useful business insights into one clear workspace."
              tags={["React", "Dashboard UI", "Data Visualisation"]} />
            <ProjectCard number="03" category="Education platform" visual="campus" title="CampusConnect"
              description="A student portal concept for keeping courses, schedules, announcements and learning progress organised in one place."
              tags={["React", "JavaScript", "Education", "UX Design"]} />
            <ProjectCard number="04" category="Productivity application" visual="tasks" title="TaskFlow"
              description="A productivity app concept with project boards, task priorities and progress summaries designed to make everyday work easier to manage."
              tags={["React", "Local UI State", "Product Design"]} />
          </div>

          <p className="mt-8 text-xs leading-6 text-gray-500">
            These are portfolio concept directions, not claims of completed client work or live products.
          </p>
        </div>
      </section>

      {/* ================= CONTACT ================= */}

      <section id="contact" className="skdw-contact-section relative overflow-hidden border-t border-white/10">
        <div className="skdw-contact-glow skdw-contact-glow-one" />
        <div className="skdw-contact-glow skdw-contact-glow-two" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-28 lg:py-32">
          <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-orange-400">Have a project in mind?</p>
              <h2 className="max-w-3xl text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
                Let's make something
                <span className="block text-orange-400">worth remembering.</span>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-gray-400">
              Have an idea, a challenge, or just want to say hello? I'd love to hear what you're working on.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
            <div className="skdw-contact-panel rounded-[2rem] p-7 sm:p-10">
              <div className="mb-8 flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-orange-400 shadow-[0_0_18px_rgba(255,138,36,.8)]" />
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-400">Get in touch</span>
              </div>
              <a href="mailto:nnsaikiran08@gmail.com" className="skdw-contact-link group flex items-center justify-between gap-4 border-b border-white/10 py-6">
                <span className="flex min-w-0 items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-400/20 bg-orange-400/10 text-orange-400"><Mail size={21} /></span>
                  <span className="min-w-0">
                    <span className="mb-1 block text-xs text-gray-500">EMAIL ME</span>
                    <span className="block break-all text-base font-semibold text-white sm:text-lg">nnsaikiran08@gmail.com</span>
                  </span>
                </span>
                <ArrowRight size={19} className="shrink-0 text-gray-500 transition group-hover:translate-x-1 group-hover:text-orange-400" />
              </a>
              <a href="tel:9059457459" className="skdw-contact-link group flex items-center justify-between gap-4 py-6">
                <span className="flex min-w-0 items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-400/20 bg-orange-400/10 text-orange-400"><Phone size={21} /></span>
                  <span>
                    <span className="mb-1 block text-xs text-gray-500">CALL ME</span>
                    <span className="block text-base font-semibold text-white sm:text-lg">9059457459</span>
                  </span>
                </span>
                <ArrowRight size={19} className="shrink-0 text-gray-500 transition group-hover:translate-x-1 group-hover:text-orange-400" />
              </a>
            </div>

            <div className="skdw-contact-cta relative flex flex-col justify-between overflow-hidden rounded-[2rem] p-7 sm:p-10">
              <div className="relative z-10">
                <span className="inline-flex rounded-full border border-orange-300/25 bg-orange-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-300">Let's collaborate</span>
                <h3 className="mt-8 max-w-sm text-3xl font-bold leading-tight text-white sm:text-4xl">Your next big idea starts with a conversation.</h3>
                <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">Tell me a little about what you want to build. Let's turn the idea into a clear next step.</p>
              </div>
              <a href="mailto:nnsaikiran08@gmail.com?subject=Let's%20work%20together" className="skdw-contact-button group relative z-10 mt-12 inline-flex w-fit items-center gap-3 rounded-full px-6 py-4 text-sm font-bold text-black transition hover:-translate-y-1">
                Start a conversation
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </a>
              <div className="skdw-contact-orbit" aria-hidden="true"><span /><span /><span /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
        © 2026 Sai Kiran Digital World. Built with React.
      </footer>

      {/* =====================================================
          CODE MODALS
          ===================================================== */}

      {showHTMLCode && (
        <CodeModal
          code={htmlSourceCode}
          title="Birthday Wishes"
          language="HTML"
          filename="birthday.html"
          onClose={() => setShowHTMLCode(false)}
        />
      )}

      {showCCode && (
        <CodeModal
          code={cSourceCode}
          title="Student Record Management System"
          language="C"
          filename="StudentRecordManagementSystem.c"
          onClose={() => setShowCCode(false)}
        />
      )}

      {showExpenseCode && (
        <CodeModal
          code={expenseSourceCode}
          title="Personal Expense Tracker"
          language="Python"
          filename="expensetracker.py"
          onClose={() => setShowExpenseCode(false)}
        />
      )}

    </div>
  );
}

/* =========================================================
   STAT CARD
   ========================================================= */

function StatCard({ number, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-5">

      <div className="text-3xl font-bold text-white">
        {number}
      </div>

      <p className="mt-2 text-sm text-gray-500">
        {text}
      </p>

    </div>
  );
}

/* =========================================================
   SERVICE CARD
   ========================================================= */

function ServiceCard({
  icon,
  title,
  text,
}) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="skdw-service-card group relative flex min-h-[285px] flex-col rounded-3xl border border-white/10 p-8 transition duration-300 hover:-translate-y-2"
    >
      <div className="mb-7 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-400/25 bg-orange-400/10 text-orange-400 shadow-[0_8px_24px_rgba(255,138,36,0.08)]">
        {icon}
      </div>
      <h3 className="mb-3 block text-xl font-bold leading-snug text-white">
        {title}
      </h3>
      <p className="mt-0 block text-sm leading-7 text-gray-300">
        {text}
      </p>
      <div className="mt-auto pt-7 text-xs font-semibold uppercase tracking-[0.2em] text-orange-400/80">
        Explore capability <ArrowRight size={14} className="ml-2 inline" />
      </div>
    </motion.div>
  );
}

/* =========================================================
   PROJECT CARD
   ========================================================= */

function ProjectCard({
  number, category, visual, title, description, tags, link, onViewCode,
}) {
  const previewRows = {
    commerce: ["Discover products", "New arrivals", "Featured collection"],
    analytics: ["Weekly performance", "Revenue overview", "Traffic sources"],
    campus: ["My courses", "Today's schedule", "Learning progress"],
    tasks: ["Project workspace", "In progress", "Completed tasks"],
  }[visual] || ["Project overview", "Recent activity", "Quick actions"];

  return (
    <motion.div whileHover={{ y: -7 }}
      className="skdw-project-card group relative overflow-hidden rounded-3xl border border-white/10 bg-[#151515] p-5 transition duration-300 hover:border-orange-400/40 hover:shadow-[0_20px_70px_rgba(255,138,36,0.08)] sm:p-7">
      <div className="absolute right-6 top-5 text-5xl font-bold text-white/[0.04]">{number}</div>

      <div className="relative mb-7 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] p-4 sm:p-5">
        <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
          </div>
          <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gray-600">SKDW / CONCEPT</span>
        </div>

        <div className="grid min-h-[142px] grid-cols-[1fr_0.78fr] gap-3">
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-orange-400">{category}</p>
              <p className="mt-2 max-w-[190px] text-lg font-semibold leading-tight text-white sm:text-xl">{title}</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {tags.slice(0, 2).map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-[9px] text-gray-400">{tag}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
            {previewRows.map((row, index) => (
              <div key={row} className="flex items-center gap-2">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-orange-400/15 text-[9px] font-bold text-orange-300">{index + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9px] text-gray-400">{row}</p>
                  <div className="mt-1 h-1 rounded-full bg-white/10">
                    <div className="h-1 rounded-full bg-orange-400/80" style={{ width: `${82 - index * 17}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-orange-300">{category}</p>
        <span className="rounded-full border border-orange-400/20 bg-orange-400/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-orange-300">Concept</span>
      </div>
      <h3 className="mt-3 text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-3 min-h-[76px] leading-7 text-gray-400">{description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-gray-300">{tag}</span>
        ))}
      </div>

      {(link || onViewCode) && (
        <div className="mt-7 flex flex-wrap gap-3">
          {link && <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-orange-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-orange-300">View Live Project <ExternalLink size={16} /></a>}
          {onViewCode && <button onClick={onViewCode} className="inline-flex items-center gap-2 rounded-full border border-orange-400/25 bg-orange-400/5 px-5 py-2.5 text-sm font-semibold text-orange-300 transition hover:bg-orange-400/10"><Code2 size={16} />View Code</button>}
        </div>
      )}
    </motion.div>
  );
}

/* =========================================================
   CODE MODAL
   ========================================================= */

function CodeModal({
  code,
  title = "Source Code",
  language = "Code",
  filename = "source.txt",
  onClose,
}) {
  const [copied, setCopied] = useState(false);

  const lines = code.split("\n");

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  // Get language icon
  const getLanguageIcon = () => {
    if (language === "Python") return "Py";
    if (language === "HTML") return "</>";
    if (language === "C") return "C";
    if (language === "CSS") return "#";
    if (language === "JavaScript") return "JS";
    if (language === "React") return "⚛";
    return language.charAt(0);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
      onClick={onClose}
    >

      <motion.div
        initial={{
          opacity: 0,
          scale: 0.94,
          y: 25,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.25,
        }}
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-[28px] border border-cyan-400/20 bg-[#080b10] shadow-[0_0_80px_rgba(34,211,238,0.12)]"
      >

        {/* Glow Effects */}

        <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-32 -right-32 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

        {/* Header */}

        <div className="relative flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-4">

          <div className="flex items-center gap-4">

            {/* Language Icon */}

            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 font-bold text-cyan-400">
              {getLanguageIcon()}
            </div>

            <div>

              <div className="flex items-center gap-2">

                <h3 className="font-semibold text-white">
                  {title}
                </h3>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-cyan-400">
                  {language}
                </span>

              </div>

              <p className="mt-1 text-xs text-gray-500">
                {filename}
              </p>

            </div>

          </div>

          {/* Close Button */}

          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-400 transition hover:border-red-400/30 hover:bg-red-400/10 hover:text-red-400"
          >
            <X size={19} />
          </button>

        </div>

        {/* Browser Bar */}

        <div className="flex items-center gap-2 border-b border-white/5 bg-[#0b0e13] px-5 py-3">

          <span className="h-3 w-3 rounded-full bg-red-400/70" />

          <span className="h-3 w-3 rounded-full bg-yellow-400/70" />

          <span className="h-3 w-3 rounded-full bg-green-400/70" />

          <div className="ml-4 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-1 text-xs text-gray-600">
            {filename}
          </div>

        </div>

        {/* Code Area */}

        <div className="relative flex-1 overflow-auto bg-[#06080c]">

          <div className="min-w-max p-6">

            <div className="flex">

              {/* Line Numbers */}

              <div className="select-none pr-6 text-right font-mono text-xs leading-6 text-gray-700">

                {lines.map((_, index) => (
                  <div key={index}>
                    {index + 1}
                  </div>
                ))}

              </div>

              {/* Code */}

              <pre className="font-mono text-[13px] leading-6">

                <code className="text-gray-300">
                  {lines.map((line, index) => (
                    <div key={index}>
                      <CodeLine line={line} language={language} />
                    </div>
                  ))}
                </code>

              </pre>

            </div>

          </div>

        </div>

        {/* Bottom Bar */}

        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-5 py-3">

          <div className="flex items-center gap-3 text-xs text-gray-600">

            <span className="h-2 w-2 rounded-full bg-cyan-400" />

            {language} Source Code

            <span className="text-gray-700">
              •
            </span>

            {lines.length} lines

          </div>

          <button
            onClick={copyCode}
            className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-gray-300 transition hover:border-cyan-400/30 hover:text-cyan-400"
          >

            {copied ? (
              <>
                <Check size={14} />
                Copied!
              </>
            ) : (
              <>
                <Copy size={14} />
                Copy Code
              </>
            )}

          </button>

        </div>

      </motion.div>

    </div>
  );
}

/* =========================================================
   SYNTAX HIGHLIGHTING
   ========================================================= */

function CodeLine({ line, language }) {

  const trimmed = line.trim();

  // Comments
  if (
    trimmed.startsWith("//") ||
    trimmed.startsWith("/*") ||
    trimmed.startsWith("*") ||
    (language === "Python" && trimmed.startsWith("#") && !trimmed.startsWith("#include") && !trimmed.startsWith("#define")) ||
    (language === "HTML" && trimmed.startsWith("<!--"))
  ) {
    return (
      <span className="text-gray-600">
        {line || " "}
      </span>
    );
  }

  // HTML Tags
  if (language === "HTML") {
    if (trimmed.startsWith("<") && trimmed.includes(">")) {
      return (
        <span className="text-blue-300">
          {line || " "}
        </span>
      );
    }
    if (trimmed.includes("class=") || trimmed.includes("id=") || trimmed.includes("style=")) {
      return (
        <span className="text-cyan-300">
          {line || " "}
        </span>
      );
    }
  }

  // CSS Properties
  if (language === "CSS") {
    if (trimmed.includes(":")) {
      return (
        <span className="text-purple-300">
          {line || " "}
        </span>
      );
    }
  }

  // Imports/Includes
  if (
    trimmed.startsWith("#include") ||
    trimmed.startsWith("#define") ||
    trimmed.startsWith("import ") ||
    trimmed.startsWith("from ") ||
    (language === "HTML" && trimmed.startsWith("<style>")) ||
    (language === "HTML" && trimmed.startsWith("<script>"))
  ) {
    return (
      <span className="text-purple-400">
        {line || " "}
      </span>
    );
  }

  // Print/Input functions
  if (
    trimmed.startsWith("printf") ||
    trimmed.includes("printf(") ||
    trimmed.startsWith("print(") ||
    trimmed.startsWith("input(") ||
    trimmed.startsWith("alert(") ||
    trimmed.startsWith("console.log")
  ) {
    return (
      <span className="text-cyan-300">
        {line || " "}
      </span>
    );
  }

  // Function/Class definitions
  if (
    trimmed.startsWith("void ") ||
    trimmed.startsWith("int main") ||
    trimmed.startsWith("int ") ||
    trimmed.startsWith("float ") ||
    trimmed.startsWith("FILE ") ||
    trimmed.startsWith("struct ") ||
    trimmed.startsWith("def ") ||
    trimmed.startsWith("class ") ||
    trimmed.startsWith("function ") ||
    trimmed.startsWith("const ") && trimmed.includes("=")
  ) {
    return (
      <span className="text-blue-300">
        {line || " "}
      </span>
    );
  }

  // Control flow keywords
  if (
    trimmed.startsWith("return") ||
    trimmed.startsWith("break") ||
    trimmed.startsWith("case") ||
    trimmed.startsWith("default") ||
    trimmed.startsWith("if ") ||
    trimmed.startsWith("elif ") ||
    trimmed.startsWith("else:") ||
    trimmed.startsWith("for ") ||
    trimmed.startsWith("while ") ||
    trimmed.startsWith("switch") ||
    trimmed.startsWith("try") ||
    trimmed.startsWith("catch") ||
    trimmed.startsWith("finally")
  ) {
    return (
      <span className="text-purple-300">
        {line || " "}
      </span>
    );
  }

  // Default
  return (
    <span className="text-gray-300">
      {line || " "}
    </span>
  );
}

export default App;
