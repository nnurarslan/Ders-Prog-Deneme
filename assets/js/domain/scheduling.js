// assets/js/domain/scheduling.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initSchedulingPage() {
  const tableElement = document.querySelector('#schedule-table');
  if (!tableElement) return;

  try {
    const schedule = await apiGet('/schedule');
    renderTable(tableElement, schedule, [
      { key: 'day', label: 'Gün' },
      { key: 'time', label: 'Saat' },
      { key: 'course', label: 'Ders' },
      { key: 'room', label: 'Derslik' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Ders programı yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
