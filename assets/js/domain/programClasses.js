// assets/js/domain/programClasses.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initProgramClassesPage() {
  const tableElement = document.querySelector('#program-classes-table');
  if (!tableElement) return;

  try {
    const classes = await apiGet('/program-classes');
    renderTable(tableElement, classes, [
      { key: 'id', label: 'ID' },
      { key: 'name', label: 'Sınıf / Şube' },
      { key: 'term', label: 'Dönem' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Veri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
