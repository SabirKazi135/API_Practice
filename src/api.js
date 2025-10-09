function fetchUser(id) {
  const users = [
    { id: 1, name: 'Sabir' },
    { id: 2, name: 'Raees' },
    { id: 3, name: 'Ayesha' },
    { id: 4, name: 'Imran' },
    { id: 5, name: 'Fatima' },
    { id: 6, name: 'Rohan' },
    { id: 7, name: 'Zara' },
    { id: 8, name: 'Kunal' },
    { id: 9, name: 'Nisha' },
    { id: 10, name: 'Arjun' },
  ];

  return { status: 200, data: users.find((u) => u.id === id) };
}

const response = fetchUser(2);

if (response.status === 200) {
  console.log('Data: ', response.data);
  console.log('Status: ', response.status);
} else {
  console.log('Error fetching user data');
}
