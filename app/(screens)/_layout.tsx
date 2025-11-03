import { Stack } from 'expo-router';

export default function ScreensLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#4CAF50',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="create-request" 
        options={{ 
          title: 'Request Collection',
          headerBackTitle: 'Back',
        }} 
      />
      <Stack.Screen 
        name="requests" 
        options={{ 
          title: 'My Requests',
          headerBackTitle: 'Back',
        }} 
      />
      <Stack.Screen 
        name="rewards" 
        options={{ 
          title: 'My Rewards',
          headerBackTitle: 'Back',
        }} 
      />
      <Stack.Screen 
        name="explore-dropoffs" 
        options={{ 
          title: 'Drop-off Points',
          headerBackTitle: 'Back',
        }} 
      />
      <Stack.Screen 
        name="profile" 
        options={{ 
          title: 'Profile',
          headerBackTitle: 'Back',
        }} 
      />
    </Stack>
  );
}
