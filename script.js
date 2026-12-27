let patients =
JSON.parse(localStorage.getItem("patients")) || [];

let appointments =
JSON.parse(localStorage.getItem("appointments")) || [];

let prescriptions =
JSON.parse(localStorage.getItem("prescriptions")) || [];

// Give each patient an ID, and link older saved records to it
patients.forEach((p,i)=>{
if(!p.id) p.id = Date.now() + "-" + i;
});

appointments.concat(prescriptions).forEach(r=>{
if(!r.patientId){
let match = patients.find(p=>p.name===r.patient);
if(match) r.patientId = match.id;
}
});

saveAll();

function saveAll(){
localStorage.setItem("patients", JSON.stringify(patients));
localStorage.setItem("appointments", JSON.stringify(appointments));
localStorage.setItem("prescriptions", JSON.stringify(prescriptions));
}

// Show user input as plain text, never as HTML
function escapeHtml(text){
return String(text ?? "")
.replace(/&/g,"&amp;")
.replace(/</g,"&lt;")
.replace(/>/g,"&gt;")
.replace(/"/g,"&quot;")
.replace(/'/g,"&#39;");
}

function getValue(id){
return document.getElementById(id).value.trim();
}

function clearFields(...ids){
ids.forEach(id=>document.getElementById(id).value="");
}

function showMessage(id, text, type){
document.getElementById(id).innerHTML =
`<span class="${type}">${escapeHtml(text)}</span>`;
}

function recommendDoctor(type){

switch(type){

case "Cardiology":
return "Dr Sharma";

case "Dermatology":
return "Dr Gupta";

case "Orthopedic":
return "Dr Singh";

default:
return "Dr Verma";
}
}

function registerPatient(){

let name = getValue("name");
let contact = getValue("contact");
let consultation = getValue("consultation");

if(!name || !contact){
alert("Please fill all fields");
return;
}

let doctor = recommendDoctor(consultation);

patients.push({
id: String(Date.now()),
name,
contact,
consultation,
doctor
});

saveAll();
showMessage("doctorSuggestion", "Recommended Doctor : " + doctor, "success");
clearFields("name", "contact");
render();
}

function findPatient(selectId){
let id = getValue(selectId);
return patients.find(p=>p.id===id);
}

function bookAppointment(){

let patient = findPatient("patientSelect");
let date = getValue("appointmentDate");
let time = getValue("appointmentTime");

if(!patient){
showMessage("appointmentMessage", "Register a patient first.", "warning");
return;
}

if(!date || !time){
showMessage("appointmentMessage", "Choose both a date and a time.", "warning");
return;
}

let clash = appointments.find(a=>
a.doctor===patient.doctor &&
a.date===date &&
a.time===time
);

if(clash){
showMessage("appointmentMessage", "Doctor already booked at that time.", "warning");
return;
}

appointments.push({
patientId: patient.id,
patient: patient.name,
doctor: patient.doctor,
date,
time
});

saveAll();
showMessage("appointmentMessage", "Appointment Confirmed", "success");
clearFields("appointmentDate", "appointmentTime");
render();
}

function savePrescription(){

let patient = findPatient("prescriptionPatient");
let diagnosis = getValue("diagnosis");
let medicine = getValue("medicine");
let followup = getValue("followup");

if(!patient){
showMessage("prescriptionMessage", "Register a patient first.", "warning");
return;
}

if(!diagnosis || !medicine){
showMessage("prescriptionMessage", "Enter both a diagnosis and medicines.", "warning");
return;
}

prescriptions.push({
patientId: patient.id,
patient: patient.name,
diagnosis,
medicine,
followup
});

saveAll();
showMessage("prescriptionMessage", "Prescription Saved", "success");
clearFields("diagnosis", "medicine", "followup");
render();
}

function deletePatient(index){

let p = patients[index];

if(!confirm("Delete " + p.name + " along with their appointments and prescriptions?")) return;

patients.splice(index,1);
appointments = appointments.filter(a=>a.patientId!==p.id);
prescriptions = prescriptions.filter(r=>r.patientId!==p.id);

saveAll();
render();
}

function deleteAppointment(index){
if(!confirm("Delete this appointment?")) return;
appointments.splice(index,1);
saveAll();
render();
}

function deletePrescription(index){
if(!confirm("Delete this prescription?")) return;
prescriptions.splice(index,1);
saveAll();
render();
}

// Build one table row with a Delete button
function row(cells, deleteFn, index){
return "<tr>" +
cells.map(c=>`<td>${escapeHtml(c)}</td>`).join("") +
`<td><button onclick="${deleteFn}(${index})">Delete</button></td></tr>`;
}

function render(){

document.getElementById("patientTable").innerHTML =
patients.map((p,i)=>
row([p.name, p.contact, p.consultation, p.doctor], "deletePatient", i)
).join("");

document.getElementById("appointmentTable").innerHTML =
appointments.map((a,i)=>
row([a.patient, a.doctor, a.date, a.time], "deleteAppointment", i)
).join("");

document.getElementById("prescriptionTable").innerHTML =
prescriptions.map((r,i)=>
row([r.patient, r.diagnosis, r.medicine, r.followup || "-"], "deletePrescription", i)
).join("");

let options = patients.map(p=>
`<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (${escapeHtml(p.contact)})</option>`
).join("");

["patientSelect", "prescriptionPatient"].forEach(id=>{
let select = document.getElementById(id);
let chosen = select.value;
select.innerHTML = options;
if(patients.some(p=>p.id===chosen)) select.value = chosen;
});

document.getElementById("reminders").innerHTML =
prescriptions.filter(r=>r.followup).map(r=>
`<p><b>${escapeHtml(r.patient)}</b> : Follow-up on ${escapeHtml(r.followup)}</p>`
).join("");
}

render();
