
const form = document.getElementById("registrationForm");
const memberTable = document.getElementById("memberTable");
const searchInput = document.getElementById("searchInput");
const formMessage = document.getElementById("formMessage");

// DEMO ONLY: Browser storage is not a secure SACCO database.
let members = JSON.parse(localStorage.getItem("kssDemoMembers") || "[]");

function saveMembers() {
  localStorage.setItem("kssDemoMembers", JSON.stringify(members));
}

function generateMemberID() {
  return "KSS-" + Date.now().toString().slice(-6);
}

function renderMembers(search = "") {
  memberTable.innerHTML = "";

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(search.toLowerCase()) ||
    member.id.toLowerCase().includes(search.toLowerCase())
  );

  if (filteredMembers.length === 0) {
    memberTable.innerHTML = `
      <tr>
        <td colspan="5">No members found.</td>
      </tr>
    `;
    return;
  }

  filteredMembers.forEach(member => {
    const row = document.createElement("tr");

    const values = [
      member.id,
      member.name,
      member.gender,
      member.maritalStatus,
      member.district
    ];

    values.forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    memberTable.appendChild(row);
  });
}

function updateStats() {
  document.getElementById("totalMembers").textContent = members.length;

  const males = members.filter(member => member.gender === "Male").length;
  const females = members.filter(member => member.gender === "Female").length;

  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

  const recent = members.filter(member =>
    member.createdAt >= sevenDaysAgo
  ).length;

  document.getElementById("maleMembers").textContent = males;
  document.getElementById("femaleMembers").textContent = females;
  document.getElementById("pendingMembers").textContent = recent;
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const member = {
    id: generateMemberID(),
    name: document.getElementById("fullName").value.trim(),
    gender: document.getElementById("gender").value,
    maritalStatus: document.getElementById("maritalStatus").value,
    dob: document.getElementById("dob").value,
    phone: document.getElementById("phone").value.trim(),
    email: document.getElementById("email").value.trim(),
    district: document.getElementById("district").value.trim(),
    sector: document.getElementById("sector").value.trim(),
    cell: document.getElementById("cell").value.trim(),
    village: document.getElementById("village").value.trim(),
    occupation: document.getElementById("occupation").value.trim(),
    createdAt: Date.now()
  };

  members.unshift(member);

  saveMembers();
  renderMembers();
  updateStats();

  formMessage.textContent =
    "Registration submitted! Member ID: " + member.id;

  formMessage.style.color = "#14532d";

  form.reset();
});

searchInput.addEventListener("input", function() {
  renderMembers(searchInput.value);
});

renderMembers();
updateStats();
