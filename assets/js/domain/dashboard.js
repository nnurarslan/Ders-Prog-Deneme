// assets/js/domain/dashboard.js
import { apiGet } from '../mockApiClient.js';

export async function initDashboardPage() {
  const root = document.querySelector('#dashboard-cards');
  if (!root) return;

  try {
    const faculties = await apiGet('/faculties');
    const departments = await apiGet('/departments');
    const instructors = await apiGet('/instructors');
    const courses = await apiGet('/courses');

    const metrics = [
      { title: 'Fakülte Sayısı', value: faculties.length },
      { title: 'Bölüm Sayısı', value: departments.length },
      { title: 'Öğretim Elemanı', value: instructors.length },
      { title: 'Ders Sayısı', value: courses.length }
    ];

    root.innerHTML = '';
    metrics.forEach(m => {
      const card = document.createElement('div');
      card.className = 'dashboard-card';

      const titleEl = document.createElement('div');
      titleEl.className = 'dashboard-card__title';
      titleEl.textContent = m.title;

      const valueEl = document.createElement('div');
      valueEl.className = 'dashboard-card__value';
      valueEl.textContent = m.value;

      card.appendChild(titleEl);
      card.appendChild(valueEl);
      root.appendChild(card);
    });
  } catch (err) {
    root.innerHTML = '<p>Dashboard verileri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
