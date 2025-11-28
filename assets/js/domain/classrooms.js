// assets/js/domain/classrooms.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initClassroomsPage() {
  const tableElement = document.querySelector('#classrooms-table');
  if (!tableElement) return;

  try {
    const classrooms = await apiGet('/classrooms');
    renderTable(tableElement, classrooms, [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Derslik' },
      { key: 'capacity', label: 'Kapasite' },
      { key: 'type', label: 'Tür' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Veri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
