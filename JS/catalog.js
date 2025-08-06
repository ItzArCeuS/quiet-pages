document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById('journal-container');
  const journals = JSON.parse(localStorage.getItem("journalEntries")) || [];

  if (journals) {
    // create a delete all button
    const deletebtnDiv = document.createElement("div");
    deletebtnDiv.classList.add("delete-outer-div");

    const deleteAll = document.createElement("button");
    deleteAll.classList.add("delete-all-btn");
    deleteAll.textContent = "Delete All";
    deleteAll.addEventListener("click", () => {
      const confirmDel = confirm("Are you sure you want to delete all of your journal entries? This action can't be undone.");
      if (confirmDel) {
        localStorage.removeItem("journalEntries");
        const container = document.getElementById('journal-container');
        container.innerHTML = "";
      }
    })
    deletebtnDiv.appendChild(deleteAll);
    container.appendChild(deletebtnDiv);

  }

  journals.forEach((entry, index) => {
    // create a card 
    const card = document.createElement("div");
    card.classList.add("card");

    // create delete button 
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "&times;";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", () => {
      // Remove from localStorage and DOM
      journals.splice(index, 1);
      localStorage.setItem("journalEntries", JSON.stringify(journals));
      card.remove();
    });
    card.appendChild(deleteBtn);

    // create a p tag for journal text 
    const textEl = document.createElement("p");
    textEl.textContent = entry.text;
    card.appendChild(textEl);

    // create footer 
    const footer = document.createElement("div");
    footer.classList.add("footer");
    const titleEl = document.createElement("h2");
    titleEl.textContent = entry.title;
    footer.appendChild(titleEl);
    const dateEl = document.createElement("p");
    dateEl.textContent = entry.date;
    footer.appendChild(dateEl);
    card.appendChild(footer);

    container.appendChild(card);
  })
})