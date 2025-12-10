function  buildGrid(data) {
    const tableBody = document.querySelector('#employees tbody');
    data.forEach(employee => {
        const row = document.createElement('tr');
        const idCell = document.createElement('td');    
        idCell.textContent = employee.id;
        row.appendChild(idCell);
        const nameCell = document.createElement('td');
        nameCell.textContent = employee.name;
        row.appendChild(nameCell);
        const extCell = document.createElement('td');
        extCell.textContent = employee.ext;
        row.appendChild(extCell);
        const emailCell = document.createElement('td');
        emailCell.textContent = employee.email;
        row.appendChild(emailCell);
        const departmentCell = document.createElement('td');
        departmentCell.textContent = employee.department;
        row.appendChild(departmentCell);
        //const actionsCell =  document.createElement('td');
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'X';
        row.appendChild(deleteButton);  
        tableBody.appendChild(row);
        deleteButton.style.backgroundColor = 'red';
        deleteButton.style.border = 'none'; 
// To make the text more visible, we can add white text color
        deleteButton.style.color = 'white';

        deleteButton.onclick = function() {
         row.remove(); // Delete the entire line
//Decrementing the counter
    count--;
    updateCountDisplay();  
}
    });
    
}

// Retrieving data from the employees.json file
fetch('employees.json')
    .then(response => response.json())
    .then(data => {
        //populateTable(data);
    buildGrid(data);
    })
    .catch(error => {
        console.error('Error loading JSON file:', error);
    });
