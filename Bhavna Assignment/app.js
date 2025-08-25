
function getCompanies() {
  const saved = localStorage.getItem('companies');
  return saved ? JSON.parse(saved) : [];
}


function saveCompanies(companies) {
  localStorage.setItem('companies', JSON.stringify(companies));
}

function showForm() {
  document.getElementById('companyList').style.display = 'none';
  document.getElementById('companyForm').style.display = 'block';
  document.getElementById('form').reset();
}


function hideForm() {
  document.getElementById('companyList').style.display = 'block';
  document.getElementById('companyForm').style.display = 'none';
}


function addCompany() {
  const name = document.getElementById('companyName').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;

  if (!name || !email || !phone) {
    alert('Please fill all fields');
    return;
  }

  const companies = getCompanies();
  const newCompany = {
    id: Date.now(),
    name: name,
    email: email,
    phone: phone
  };

  companies.push(newCompany);
  saveCompanies(companies);
  
  hideForm();
  showCompanies();
  alert('Company added successfully!');
}


function deleteCompany(id) {
  if (confirm('Delete this company?')) {
    const companies = getCompanies();
    const filtered = companies.filter(company => company.id !== id);
    saveCompanies(filtered);
    showCompanies();
    alert('Company deleted!');
  }
}


function showCompanies() {
  const companies = getCompanies();
  const tbody = document.getElementById('companyTableBody');
  
  if (companies.length === 0) {
    tbody.innerHTML = '<tr><td colspan="4" style="text-align: center;">No companies found</td></tr>';
    return;
  }

  let html = '';
  companies.forEach(company => {
    html += `
      <tr>
        <td>${company.name}</td>
        <td>${company.email}</td>
        <td>${company.phone}</td>
        <td>
          <button onclick="deleteCompany(${company.id})" class="btn danger">Delete</button>
        </td>
      </tr>
    `;
  });
  
  tbody.innerHTML = html;
}

// When page loads
document.addEventListener('DOMContentLoaded', function() {
  // Show companies
  showCompanies();
  
  // Add button click
  document.getElementById('addBtn').onclick = showForm;
  
  // Cancel button click
  document.getElementById('cancelBtn').onclick = hideForm;
  
  // Form submit
  document.getElementById('form').onsubmit = function(e) {
    e.preventDefault();
    addCompany();
  };
});


