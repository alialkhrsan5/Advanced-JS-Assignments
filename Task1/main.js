// 1. Tuodaan tarvittavat palaset muista moduuleista
import { baseUrl } from './variables.js';
import { fetchData } from './utils.js';
import { restaurantRow, restaurantModal } from './components.js';

const target = document.querySelector('#target');
const modal = document.querySelector('#modal');
const modalContent = document.querySelector('#info'); 
const closeBtn = document.querySelector('#close-modal');

const getRestaurants = async () => {
  try {
    // Käytetään fetchData-apufunktiota ja baseUrl-muuttujaa
    const restaurants = await fetchData(`${baseUrl}/restaurants`);

    // Aakkosjärjestys
    restaurants.sort((a, b) => a.name.localeCompare(b.name));

    restaurants.forEach((rest) => {
      // 3. Käytetään restaurantRow-komponenttia rivin luomiseen
      const tr = restaurantRow(rest);

      tr.addEventListener('click', async () => {
        // Korostus
        document.querySelectorAll('tr').forEach((r) => r.classList.remove('highlight'));
        tr.classList.add('highlight');

        try {
          // Haetaan päivän menu
          const menuData = await fetchData(`${baseUrl}/restaurants/daily/${rest._id}/fi`);
          
          // 4. Käytetään restaurantModal-komponenttia sisällön luomiseen
          modalContent.innerHTML = restaurantModal(rest, menuData);
          modal.showModal();
        } catch (err) {
          modalContent.innerHTML = '<p>Menun haku epäonnistui.</p>';
          modal.showModal();
        }
      });
      target.appendChild(tr);
    });
  } catch (error) {
    console.error('Virhe:', error.message);
  }
};

closeBtn.addEventListener('click', () => modal.close());

// Käynnistetään sovellus
getRestaurants();