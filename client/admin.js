const tableBody = document.getElementById("submissionsTable");
const totalCount = document.getElementById("totalCount");
const todayCount = document.getElementById("todayCount");
const uniqueCount = document.getElementById("uniqueCount");
const searchInput = document.getElementById("searchInput");

let allSubmissions = [];

async function fetchSubmissions() {
  try {
    const response = await fetch("http://localhost:5000/api/contact");
    const result = await response.json();

    allSubmissions = result.contacts || [];

    updateStats(allSubmissions);
    displaySubmissions(allSubmissions);
  } catch (error) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-message">Failed to load submissions.</td>
      </tr>
    `;
  }
}

function updateStats(submissions) {
  totalCount.innerText = submissions.length;

  const today = new Date().toDateString();

  const todaysSubmissions = submissions.filter((item) => {
    return new Date(item.createdAt).toDateString() === today;
  });

  const uniqueEmails = new Set(submissions.map((item) => item.email));

  todayCount.innerText = todaysSubmissions.length;
  uniqueCount.innerText = uniqueEmails.size;
}

function displaySubmissions(submissions) {
  if (!submissions || submissions.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-message">No submissions found.</td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = submissions.map((contact) => {
    const date = new Date(contact.createdAt).toLocaleString();

    return `
      <tr>
        <td>${contact.name}</td>
        <td>${contact.email}</td>
        <td class="message-cell">${contact.message}</td>
        <td>${date}</td>
        <td>
          <button class="view-btn" onclick="viewMessage('${encodeURIComponent(contact.message)}')">
            View
          </button>

          <button class="delete-btn" onclick="deleteSubmission('${contact._id}')">
            Delete
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

searchInput.addEventListener("input", () => {
  const searchValue = searchInput.value.toLowerCase();

  const filteredSubmissions = allSubmissions.filter((item) => {
    return (
      item.name.toLowerCase().includes(searchValue) ||
      item.email.toLowerCase().includes(searchValue) ||
      item.message.toLowerCase().includes(searchValue)
    );
  });

  displaySubmissions(filteredSubmissions);
});

function viewMessage(message) {
  alert(decodeURIComponent(message));
}

async function deleteSubmission(id) {
  const confirmDelete = confirm("Are you sure you want to delete this submission?");

  if (!confirmDelete) return;

  try {
    await fetch(`http://localhost:5000/api/contact/${id}`, {
      method: "DELETE"
    });

    fetchSubmissions();
  } catch (error) {
    alert("Failed to delete submission");
  }
}

function downloadCSV() {
  let csv = "Name,Email,Message,Date\n";

  allSubmissions.forEach((item) => {
    const date = new Date(item.createdAt).toLocaleString();

    csv += `"${item.name}","${item.email}","${item.message}","${date}"\n`;
  });

  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "she-can-submissions.csv";
  a.click();

  window.URL.revokeObjectURL(url);
}

fetchSubmissions();