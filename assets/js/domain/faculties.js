// assets/js/domain/faculties.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initFacultiesPage() {
  const tableElement = document.querySelector('#faculties-table');
  if (!tableElement) return;

  try {
    const faculties = await apiGet('/faculties');
    renderTable(tableElement, faculties, [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Fakülte Adı' },
      { key: 'code', label: 'Kod' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Veri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
