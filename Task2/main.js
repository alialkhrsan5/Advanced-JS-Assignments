import { baseUrl } from './variables.js';
import { fetchData } from './utils.js';
import { restaurantRow, restaurantModal } from './components.js';

const target = document.querySelector('#target');
const modal = document.querySelector('#modal');
const modalContent = document.querySelector('#info');
const closeBtn = document.querySelector('#close-modal');

// Tallennetaan haettu data muistiin suodatusta varten
let allRestaurants = [];

// Funktio, joka piirtää ravintolat (käyttää forEach)
const renderRestaurants = (restaurants) => {
  target.innerHTML = ''; // Tyhjennetään taulukko
  
  restaurants.forEach((rest) => {
    const tr = restaurantRow(rest);

    tr.addEventListener('click', async () => {
      document.querySelectorAll('tr').forEach((r) => r.classList.remove('highlight'));
      tr.classList.add('highlight');

      try {
        const menuData = await fetchData(`${baseUrl}/restaurants/daily/${rest._id}/fi`);
        modalContent.innerHTML = restaurantModal(rest, menuData);
        modal.showModal();
      } catch (err) {
        modalContent.innerHTML = '<p>Menun haku epäonnistui.</p>';
        modal.showModal();
      }
    });
    target.appendChild(tr);
  });
};

// Alkuhaku
const getRestaurants = async () => {
  try {
    allRestaurants = await fetchData(`${baseUrl}/restaurants`);
    allRestaurants.sort((a, b) => a.name.localeCompare(b.name));
    renderRestaurants(allRestaurants);
  } catch (error) {
    console.error('Virhe:', error.message);
  }
};


document.querySelector('#sodexo').addEventListener('click', () => {
  const filtered = allRestaurants.filter(r => r.company === 'Sodexo');
  renderRestaurants(filtered);
});

document.querySelector('#compass').addEventListener('click', () => {
  const filtered = allRestaurants.filter(r => r.company === 'Compass Group');
  renderRestaurants(filtered);
});

document.querySelector('#reset').addEventListener('click', () => {
  renderRestaurants(allRestaurants);
});

closeBtn.addEventListener('click', () => modal.close());

getRestaurants();