const defaultExpenses = [
];

let expenses = [...defaultExpenses];

const tableBody = document.getElementById("expenseTable");
const totalSpan = document.getElementById("totalAmount");
const timeBadge = document.getElementById("timeBadge");
const spaceBadge = document.getElementById("spaceBadge");
const compBadge = document.getElementById("compBadge");
const swapBadge = document.getElementById("swapBadge");
const explanationEl = document.getElementById("explanation");

function resetAllExpenses() {
  expenses = [];
  renderTable(expenses);
  timeBadge.textContent = "Time: —";
  compBadge.textContent = "Comparisons: 0";
  swapBadge.textContent = "Swaps/Shifts: 0";
  explanationEl.textContent = "All expenses have been reset. You can now add new expenses.";
}

function renderTable(list) {
  tableBody.innerHTML = "";
  let total = 0;

  list.forEach((item, index) => {
    total += item.amount;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.name}</td>
      <td>₹${item.amount}</td>
    `;
    tableBody.appendChild(row);
  });

  totalSpan.textContent = total;
}

// 1. BUBBLE SORT
function bubbleSort(arr, asc = true) {
  const list = arr.map(item => ({ ...item }));
  let comparisons = 0;
  let swaps = 0;
  const n = list.length;

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      const condition = asc
        ? list[j].amount > list[j + 1].amount
        : list[j].amount < list[j + 1].amount;

      if (condition) {
        [list[j], list[j + 1]] = [list[j + 1], list[j]];
        swaps++;
        swapped = true;
      }
    }
    if (!swapped) break;
  }

  return {
    sorted: list,
    comparisons,
    swaps,
    time: swaps === 0 ? "Best: O(n)" : "Avg/Worst: O(n²)",
    explanation: `Bubble Sort compared adjacent expenses ${comparisons} times and performed ${swaps} neighbor swaps, pushing the ${asc ? "largest" : "smallest"} bills to the end on each pass.`
  };
}

// 2. SELECTION SORT
function selectionSort(arr, asc = true) {
  const list = arr.map(item => ({ ...item }));
  let comparisons = 0;
  let swaps = 0;
  const n = list.length;

  for (let i = 0; i < n - 1; i++) {
    let targetIdx = i;
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      const condition = asc
        ? list[j].amount < list[targetIdx].amount
        : list[j].amount > list[targetIdx].amount;

      if (condition) {
        targetIdx = j;
      }
    }
    if (targetIdx !== i) {
      [list[i], list[targetIdx]] = [list[targetIdx], list[i]];
      swaps++;
    }
  }

  return {
    sorted: list,
    comparisons,
    swaps,
    time: "Best/Avg/Worst: O(n²)",
    explanation: `Selection Sort scanned the unsorted bills ${comparisons} times to pick the ${asc ? "lowest" : "highest"} expense first, needing only ${swaps} total swaps.`
  };
}

// 3. INSERTION SORT
function insertionSort(arr, asc = true) {
  const list = arr.map(item => ({ ...item }));
  let comparisons = 0;
  let shifts = 0;

  for (let i = 1; i < list.length; i++) {
    const key = list[i];
    let j = i - 1;

    while (j >= 0) {
      comparisons++;
      const condition = asc
        ? list[j].amount > key.amount
        : list[j].amount < key.amount;

      if (condition) {
        list[j + 1] = list[j];
        shifts++;
        j--;
      } else {
        break;
      }
    }
    list[j + 1] = key;
  }

  return {
    sorted: list,
    comparisons,
    swaps: shifts,
    time: shifts === 0 ? "Best: O(n)" : "Avg/Worst: O(n²)",
    explanation: `Insertion Sort took each expense and placed it into the already-sorted top section using ${comparisons} comparisons and ${shifts} shifts—ideal when adding new bills to a sorted list.`
  };
}

// Event Listeners
document.getElementById("addBtn").addEventListener("click", () => {
  const nameInput = document.getElementById("itemName");
  const amountInput = document.getElementById("itemAmount");
  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);

  if (!name || amount <= 0) return;

  expenses.push({ name, amount });
  nameInput.value = "";
  amountInput.value = "";
  renderTable(expenses);
  explanationEl.textContent = `Added "${name}" (₹${amount}). Click Sort Now to re-order with your chosen algorithm.`;
});

document.getElementById("sortBtn").addEventListener("click", () => {
  const algo = document.getElementById("algorithm").value;
  const asc = document.getElementById("order").value === "asc";

  let result;
  if (algo === "bubble") result = bubbleSort(expenses, asc);
  else if (algo === "selection") result = selectionSort(expenses, asc);
  else result = insertionSort(expenses, asc);

  expenses = result.sorted;
  renderTable(expenses);

  timeBadge.textContent = `Time: ${result.time}`;
  spaceBadge.textContent = "Space: O(1) In-Place";
  compBadge.textContent = `Comparisons: ${result.comparisons}`;
  swapBadge.textContent = `Swaps/Shifts: ${result.swaps}`;
  explanationEl.textContent = result.explanation;
});

document.getElementById("resetBtn").addEventListener("click", () => {
  expenses = [...defaultExpenses];
  renderTable(expenses);
  timeBadge.textContent = "Time: —";
  compBadge.textContent = "Comparisons: 0";
  swapBadge.textContent = "Swaps/Shifts: 0";
  explanationEl.textContent = "Sample expenses restored. Pick a sorting algorithm and click Sort Now.";
});

// Initial render
renderTable(expenses);