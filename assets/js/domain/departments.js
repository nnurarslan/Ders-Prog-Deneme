// assets/js/domain/departments.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initDepartmentsPage() {
  const tableElement = document.querySelector('#departments-table');
  if (!tableElement) return;

  try {
    const departments = await apiGet('/departments');
    renderTable(tableElement, departments, [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Bölüm Adı' },
      { key: 'code', label: 'Kod' },
      { key: 'faculty', label: 'Fakülte' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Veri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
