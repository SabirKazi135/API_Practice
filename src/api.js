async function restApi() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',

    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Hello API',
      body: 'Learning Rest API basics',
      userId: 1,
    }),
  });
  const data = await res.json();
  console.log('Created: ', data);
}

restApi();

async function updatePost() {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Updated Title!' }),
  });

  const data = await res.json();
  console.log('✅ Updated:', data);
}
updatePost();
