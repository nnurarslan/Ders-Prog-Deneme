// assets/js/domain/courses.js
import { apiGet } from '../mockApiClient.js';
import { renderTable } from '../ui/table.js';

export async function initCoursesPage() {
  const tableElement = document.querySelector('#courses-table');
  if (!tableElement) return;

  try {
    const courses = await apiGet('/courses');
    renderTable(tableElement, courses, [
      { key: 'id', label: 'ID' },
      { key: 'code', label: 'Ders Kodu' },
      { key: 'name', label: 'Ders Adı' },
      { key: 'department', label: 'Bölüm' }
    ]);
  } catch (err) {
    tableElement.innerHTML = '<p>Veri yüklenirken bir hata oluştu.</p>';
    console.error(err);
  }
}
