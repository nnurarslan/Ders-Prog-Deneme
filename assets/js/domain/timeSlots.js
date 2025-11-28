// assets/js/domain/timeSlots.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initTimeSlotsPage() {
  const tableElement = document.querySelector('#time-slots-table');
  if (!tableElement) return;

  try {
    const slots = await apiGet('/time-slots');
    renderTable(tableElement, slots, [
      { key: 'id', label: 'ID' },
      { key: 'day', label: 'Gün' },
      { key: 'start', label: 'Başlangıç' },
      { key: 'end', label: 'Bitiş' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Veri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
