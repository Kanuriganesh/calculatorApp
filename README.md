# 🧮 JavaScript Calculator App

A simple and interactive **Calculator Web Application** built using **Vanilla JavaScript, HTML, and DOM manipulation**. This project supports basic arithmetic operations along with additional functionalities like square and reciprocal.

---

## 🚀 Features

* ✅ Basic operations: `+`, `-`, `*`, `/`
* ✅ Decimal support (`.`)
* ✅ Percentage (`%`)
* ✅ Square (`x²`)
* ✅ Reciprocal (`1/x`)
* ✅ Clear (`C`, `CE`)
* ✅ Delete last character
* ✅ Input validation (prevents invalid expressions)
* ✅ Safe evaluation (avoids direct `eval()` usage)

---

## 🛠️ Tech Stack

* **HTML**
* **CSS** (optional for styling)
* **JavaScript (ES6+)**

---

## 📂 Project Structure

```
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## ⚙️ How It Works

### 1. Button Configuration

All calculator buttons are defined in an array:

```js
const calculaterList = [
  { id: "1", value: "1" },
  { id: "+", value: "+" },
  ...
];
```

These are dynamically rendered into the UI.

---

### 2. Event Handling

Each button triggers:

```js
eachListItem.onclick = () => OutputFunction(eachItem)
```

---

### 3. Input Handling Logic

* Prevents multiple operators in sequence
* Handles special operations like:

  * `x² → **2`
  * `1/x → 1/value`
* Deletes last character manually

---

### 4. Expression Evaluation

Instead of using `eval()`, a safer approach is used:

```js
if (/^[0-9+\-*/().\s]+$/.test(value)) {
  const result = Function(`"use strict"; return (${value})`)();
}
```

✔ Ensures only valid math expressions are executed
✔ Prevents malicious code execution

---

## 🔒 Safety Considerations

* ❌ Avoids `eval()` (unsafe)
* ✅ Uses regex validation before execution
* ✅ Uses `Function()` in controlled environment

---

## 🧪 Example Inputs

| Input     | Output |
| --------- | ------ |
| `2+3*5`   | `17`   |
| `10/2`    | `5`    |
| `4x²`     | `16`   |
| `1/x (5)` | `0.2`  |

---

## ⚠️ Limitations

* No keyboard input support
* No advanced functions (sin, cos, log)
* No expression history
* UI can be improved

---

## 💡 Future Improvements

* 🔹 Add keyboard support
* 🔹 Add scientific calculator features
* 🔹 Improve UI/UX with animations
* 🔹 Add history tracking
* 🔹 Convert to React / Next.js

---

## 🧑‍💻 Author

**Ganesh**
Full Stack Developer | JavaScript Enthusiast

---

## 📌 Conclusion

This project demonstrates:

* Strong understanding of **DOM manipulation**
* Handling **user input safely**
* Building **real-world logic without frameworks**

---

⭐ Feel free to fork, improve, and build upon this!
