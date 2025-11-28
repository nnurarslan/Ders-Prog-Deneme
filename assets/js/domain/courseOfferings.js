// assets/js/domain/courseOfferings.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initCourseOfferingsPage() {
  const tableElement = document.querySelector('#course-offerings-table');
  if (!tableElement) return;

  try {
    const offerings = await apiGet('/course-offerings');
    renderTable(tableElement, offerings, [
      { key: 'id', label: 'ID' },
      { key: 'course', label: 'Ders' },
      { key: 'instructor', label: 'Öğretim Elemanı' },
      { key: 'class', label: 'Sınıf / Şube' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Veri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
