import { useEffect, useState } from 'react';

function Pokemon() {
  function getUser(id) {
    const users = [
      {
        id: 1,
        title: 'Introduction to APIs',
        content:
          'APIs allow different software systems to communicate with each other using requests and responses.',
      },
      {
        id: 2,
        title: 'Understanding REST',
        content:
          'REST APIs follow principles like statelessness and resource-based endpoints to simplify web communication.',
      },
      {
        id: 3,
        title: 'HTTP Methods Explained',
        content:
          'GET, POST, PUT, PATCH, and DELETE are standard HTTP methods used to interact with resources on a server.',
      },
      {
        id: 4,
        title: 'JSON Basics',
        content:
          'JSON (JavaScript Object Notation) is a lightweight format for sending structured data over the web.',
      },
      {
        id: 5,
        title: 'Error Handling in APIs',
        content:
          'APIs return status codes like 200, 404, and 500 to indicate success or errors, which helps clients handle responses properly.',
      },
    ];

    return users.find((user) => user.id === id);
  }

  const user = getUser(1);
  return (
    <div className="text-center text-white">
      <h1>User: {user.title}</h1>
      <p>Content: {user.content}</p>
    </div>
  );
}

export default Pokemon;
