// Load data
window.onload = function () {
loadLeads();
loadProperties();
};

// Add Lead
function addLead() {
let name = document.getElementById("name").value;
let phone = document.getElementById("phone").value;
let budget = document.getElementById("budget").value;
let status = document.getElementById("status").value;

let lead = { name, phone, budget, status };

let leads = JSON.parse(localStorage.getItem("leads")) || [];
leads.push(lead);

localStorage.setItem("leads", JSON.stringify(leads));

loadLeads();
}

// Show Leads
function loadLeads() {
let leads = JSON.parse(localStorage.getItem("leads")) || [];
let list = document.getElementById("leadList");
list.innerHTML = "";

leads.forEach(l => {
let li = document.createElement("li");
li.innerText = `${l.name} - ₹${l.budget} (${l.status})`;
list.appendChild(li);
});
}

// Add Property
function addProperty() {
let location = document.getElementById("location").value;
let price = document.getElementById("price").value;

let property = { location, price };

let properties = JSON.parse(localStorage.getItem("properties")) || [];
properties.push(property);

localStorage.setItem("properties", JSON.stringify(properties));

loadProperties();
}

// Show Properties
function loadProperties() {
let properties = JSON.parse(localStorage.getItem("properties")) || [];
let list = document.getElementById("propertyList");
list.innerHTML = "";

properties.forEach(p => {
let li = document.createElement("li");
li.innerText = `${p.location} - ₹${p.price}`;
list.appendChild(li);
});
}
