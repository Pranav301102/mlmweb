import MumsLikeMeLanding from '@/components/MumsLikeMeLanding';

// This is a server component by default
async function getUsersCount() {
  // In a real implementation, you would fetch this from the database
  // const users = getAllUsers();
  // return users.length;
  
  // For now, we'll return a static number
  return 2147;
}

export default async function Home() {
  // Server-side data fetching
  const userCount = await getUsersCount();
  
  // Pass the server data to the client component
  return <MumsLikeMeLanding />;
}
