// assets/js/mockApiClient.js

const mockData = {
  '/faculties': [
    { id: 1, name: 'Mühendislik Fakültesi', code: 'ENG' },
    { id: 2, name: 'Fen-Edebiyat Fakültesi', code: 'FEN' },
    { id: 3, name: 'İktisadi ve İdari Bilimler Fakültesi', code: 'IIBF' }
  ],
  '/departments': [
    { id: 1, name: 'Bilgisayar Mühendisliği', code: 'CENG', faculty: 'Mühendislik Fakültesi' },
    { id: 2, name: 'Makine Mühendisliği', code: 'ME', faculty: 'Mühendislik Fakültesi' },
    { id: 3, name: 'Matematik', code: 'MATH', faculty: 'Fen-Edebiyat Fakültesi' }
  ],
  '/instructors': [
    { id: 1, name: 'Dr. Ahmet Yılmaz', department: 'Bilgisayar Mühendisliği', email: 'ahmet.yilmaz@example.edu' },
    { id: 2, name: 'Dr. Ayşe Demir', department: 'Matematik', email: 'ayse.demir@example.edu' }
  ],
  '/courses': [
    { id: 1, code: 'CENG101', name: 'Programlamaya Giriş', department: 'Bilgisayar Mühendisliği' },
    { id: 2, code: 'MATH101', name: 'Calculus I', department: 'Matematik' }
  ],
  '/classrooms': [
    { id: 1, name: 'A101', capacity: 60, type: 'Amfi' },
    { id: 2, name: 'B201', capacity: 30, type: 'Sınıf' }
  ],
  '/time-slots': [
    { id: 1, day: 'Pazartesi', start: '09:00', end: '10:00' },
    { id: 2, day: 'Pazartesi', start: '10:00', end: '11:00' },
    { id: 3, day: 'Salı', start: '09:00', end: '10:00' }
  ],
  '/program-classes': [
    { id: 1, name: 'Bilgisayar Müh. 1. Sınıf A Şubesi', term: '2025-2026 Güz' },
    { id: 2, name: 'Bilgisayar Müh. 2. Sınıf A Şubesi', term: '2025-2026 Güz' }
  ],
  '/course-offerings': [
    { id: 1, course: 'CENG101', instructor: 'Dr. Ahmet Yılmaz', class: 'Bilgisayar Müh. 1. Sınıf A Şubesi' },
    { id: 2, course: 'MATH101', instructor: 'Dr. Ayşe Demir', class: 'Bilgisayar Müh. 1. Sınıf A Şubesi' }
  ],
  '/schedule': [
    { day: 'Pazartesi', time: '09:00-10:00', course: 'CENG101', room: 'A101' },
    { day: 'Pazartesi', time: '10:00-11:00', course: 'MATH101', room: 'A101' },
    { day: 'Salı', time: '09:00-10:00', course: 'CENG101', room: 'B201' }
  ]
};

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

export async function apiGet(path) {
  if (Object.prototype.hasOwnProperty.call(mockData, path)) {
    await delay(150);
    return mockData[path];
  }
  throw new Error('Mock API: desteklenmeyen endpoint: ' + path);
}
