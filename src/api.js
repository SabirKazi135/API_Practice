async function updatePost() {
  const res = await fetch('http://localhost:3000/students/1', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ height: 187 }),
  });

  const data = await res.json();
  console.log('✅ Updated:', data);
}
updatePost();
