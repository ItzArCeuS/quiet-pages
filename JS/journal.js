const saveEntry = document.querySelector('.save-btn');
const clearBtn = document.querySelector('.clear-btn');

clearBtn.addEventListener("click", () => {
  document.getElementById("journal-title").value = '';
  document.getElementById("journal-text").value = '';
})

saveEntry.addEventListener("click", (e) => {
  e.preventDefault();

  const title = document.getElementById('journal-title').value.trim();
  const text = document.getElementById('journal-text').value.trim();
  const date = new Date().toLocaleDateString();

  if (!title || !text) {
    alert(`Both Title and Text are required`);
    return;
  }

  const newEntry = {
    title,
    text,
    date
  };

  let journalEntries = JSON.parse(localStorage.getItem('journalEntries')) || [];
  journalEntries.push(newEntry);

  localStorage.setItem('journalEntries', JSON.stringify(journalEntries));

  document.getElementById('journal-title').value = '';
  document.getElementById('journal-text').value = '';

  alert("Journal Saved Successfully !");
})