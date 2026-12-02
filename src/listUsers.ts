import axios from 'axios';

type User = {
  id: string;
  name: string;
  email: string;
}


export const listUsers = async () => {
  const { data } = await axios.get<User[]>('https://jsonplaceholder.typicode.com/users')

  return data
}
