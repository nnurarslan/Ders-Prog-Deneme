// assets/js/domain/instructors.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initInstructorsPage() {
  const tableElement = document.querySelector('#instructors-table');
  if (!tableElement) return;

  try {
    const instructors = await apiGet('/instructors');
    renderTable(tableElement, instructors, [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Ad Soyad' },
      { key: 'department', label: 'Bölüm' },
      { key: 'email', label: 'E-posta' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Veri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
