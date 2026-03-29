export const restaurantRow = (restaurant) => {
  const {name, company} = restaurant; // Purataan nimi ja firma objektista
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td>${name}</td>
    <td>${company}</td>
  `;
  return tr;
};

export const restaurantModal = (restaurant, menu) => {
  const {name, address, postalCode, city, phone, company} = restaurant;
  const {courses} = menu;

  let menuHtml = '<ul>';
  courses.forEach((course) => {
    // Käytetään ternary operaattoria (?) hinnan tarkistukseen (Tehtävä 2)
    const price = course.price ? course.price : '??';
    menuHtml += `<li><strong>${course.name}</strong> - ${price} €</li>`;
  });
  menuHtml += '</ul>';

  return `
    <h1>${name}</h1>
    <p>${address}, ${postalCode} ${city}</p>
    <p>Puh: ${phone || 'Ei tiedossa'}</p>
    <p><em>${company}</em></p>
    <hr>
    <h3>Päivän menu:</h3>
    ${menuHtml}
  `;
};