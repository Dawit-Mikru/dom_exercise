
//
// Question 1
document.addEventListener('DOMContentLoaded', function() {
  // 1.1 Select element with id "sample1"
  const sample1Element = document.getElementById('sample1');
  
  // 1.2 Print the element itself
  console.log('Element with id "sample1":', sample1Element);
  
  // 1.3 Print the content of the element using textContent
  console.log('Content of sample1 element:', sample1Element.textContent);
  
  // Question 2
  // 2.1 Select element with ID "techCompanies" without querySelector
  const techCompanies = document.getElementById('techCompanies');
  console.log('techCompanies element (without querySelector):', techCompanies);
  
  // 2.2 Use querySelector to select the same element
  const techCompaniesQS = document.querySelector('#techCompanies');
  console.log('techCompanies element (with querySelector):', techCompaniesQS);
  
  // 2.3 Count total companies using querySelectorAll
  const allCompanies = document.querySelectorAll('#techCompanies li');
  console.log('Total number of tech companies:', allCompanies.length);
  
  // 2.4 Select all elements with class "red" using both methods
  const redCompaniesQS = document.querySelectorAll('.red');
  console.log('Red companies (querySelectorAll):', redCompaniesQS);
  
  const redCompaniesClass = document.getElementsByClassName('red');
  console.log('Red companies (getElementsByClassName):', redCompaniesClass);
  
  // 2.5 Create new li element with content "Facebook"
  const newCompany = document.createElement('li');
  newCompany.textContent = 'Facebook';
  console.log('Newly created element:', newCompany);
  
  // 2.6 Give the new element class "blue"
  newCompany.classList.add('blue');
  
  // 2.7 Append the new element next to "Sony"
  const sonyElement = document.querySelector('#techCompanies li:last-child');
  techCompanies.appendChild(newCompany);
  
  // 2.8 Count blue companies and display result
  const blueCompanies = document.querySelectorAll('.blue');
  const blueCompaniesCount = blueCompanies.length;
  const blueCompaniesDiv = document.getElementById('blueCompanies');
  const resultParagraph = document.createElement('p');
  resultParagraph.textContent = `Number of blue companies: ${blueCompaniesCount}`;
  blueCompaniesDiv.appendChild(resultParagraph);
  
  // Question 3
  const yesButton = document.getElementById('yes');
  const noButton = document.getElementById('No');
  
  // Function to add background color
  function addBackgroundColor() {
    document.body.style.backgroundColor = '#99ecff';
  }
  
  // Function to remove background color
  function removeBackgroundColor() {
    document.body.style.backgroundColor = '';
  }
  
  // Add event listeners to buttons
  yesButton.addEventListener('click', addBackgroundColor);
  noButton.addEventListener('click', removeBackgroundColor);
  
  // Question 4
  const form = document.getElementById('adder');
  const sumDiv = document.getElementById('sum');
  
  form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent form submission
    
    // Get input values
    const firstValue = form.querySelector('input[name="first-value"]').value;
    const secondValue = form.querySelector('input[name="second-value"]').value;
    
    // Convert to numbers
    const num1 = parseFloat(firstValue);
    const num2 = parseFloat(secondValue);
    
    // Check if values are valid numbers
    if (isNaN(num1) || isNaN(num2)) {
      // Display error message
      sumDiv.textContent = 'Please enter numerical values only';
      sumDiv.style.color = 'red';
      
      // Also log to console
      console.log('Error: Please enter numerical values only');
    } else {
      // Calculate sum and average
      const sum = num1 + num2;
      const average = sum / 2;
      
      // Display result
      sumDiv.innerHTML = `
        Sum: ${sum}<br>
        Average: ${average}
      `;
      sumDiv.style.color = 'black';
      
      // Also log to console
      console.log(`Sum: ${sum}, Average: ${average}`);
    }
  });
});

