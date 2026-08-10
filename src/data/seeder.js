export function seedDemoData() {
  if (localStorage.getItem('pdt_demo_seeded') === 'true') {
    return;
  }

  // Create demo user
  const demoUser = {
    id: 'demo-user-1',
    name: 'Demo User',
    email: 'demo@pronindo.id',
    phone: '081234567890',
    password: 'demo123'
  };

  const existingUsers = JSON.parse(localStorage.getItem('pdt_users') || '[]');
  const mergedUsers = existingUsers.filter(u => u.id !== demoUser.id);
  mergedUsers.push(demoUser);
  localStorage.setItem('pdt_users', JSON.stringify(mergedUsers));

  // Create demo bookings
  const demoBookings = [
    {
      ref: 'PDT-20260810-001',
      serviceId: 'cuci',
      serviceLabel: 'Cuci AC',
      name: 'Demo User',
      phone: '081234567890',
      address: 'Jl. Jend. Sudirman No. 1, Jakarta',
      date: '2026-08-11T09:00',
      note: 'AC kurang dingin',
      orderStatus: 'received',
      paymentStatus: 'pending',
      paymentMethod: null,
      userId: 'demo-user-1',
      createdAt: '2026-08-10T08:00:00Z'
    },
    {
      ref: 'PDT-20260809-042',
      serviceId: 'perbaikan',
      serviceLabel: 'Perbaikan AC',
      name: 'Demo User',
      phone: '081234567890',
      address: 'Jl. Jend. Sudirman No. 1, Jakarta',
      date: '2026-08-10T10:00',
      note: 'AC mati total',
      orderStatus: 'confirmed',
      paymentStatus: 'paid',
      paymentMethod: 'transfer',
      userId: 'demo-user-1',
      createdAt: '2026-08-09T14:30:00Z'
    },
    {
      ref: 'PDT-20260808-017',
      serviceId: 'instalasi',
      serviceLabel: 'Instalasi AC',
      name: 'Demo User',
      phone: '081234567890',
      address: 'Jl. Jend. Sudirman No. 1, Jakarta',
      date: '2026-08-09T13:00',
      note: 'Instalasi AC baru 1 PK',
      orderStatus: 'otw',
      paymentStatus: 'paid',
      paymentMethod: 'ewallet',
      userId: 'demo-user-1',
      createdAt: '2026-08-08T09:15:00Z'
    },
    {
      ref: 'PDT-20260805-099',
      serviceId: 'freon',
      serviceLabel: 'Isi Freon',
      name: 'Demo User',
      phone: '081234567890',
      address: 'Jl. Jend. Sudirman No. 1, Jakarta',
      date: '2026-08-06T11:00',
      note: 'Tambah freon',
      orderStatus: 'completed',
      paymentStatus: 'paid',
      paymentMethod: 'cod',
      userId: 'demo-user-1',
      createdAt: '2026-08-05T16:45:00Z'
    }
  ];

  const existingBookings = JSON.parse(localStorage.getItem('pdt_bookings') || '[]');
  const existingRefs = new Set(existingBookings.map(b => b.ref));
  const newBookings = demoBookings.filter(b => !existingRefs.has(b.ref));
  
  localStorage.setItem('pdt_bookings', JSON.stringify([...existingBookings, ...newBookings]));
  localStorage.setItem('pdt_demo_seeded', 'true');
}
