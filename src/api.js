import axios from 'axios';

async function getAllStudents() {
  try {
    const response = await axios.get('http://localhost:3000/students');
    console.log('✅ Students Data:', response.data);
  } catch (error) {
    console.error('❌ Error fetching students:', error);
  }
}

getAllStudents();
