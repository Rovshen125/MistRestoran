import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import "./global.css"
import MainNav from './navigations';
import { DataProvider } from './context';
{/* App qisaltdim */}
export default function App() {
  return (
    <DataProvider>
      <MainNav />
    </DataProvider>
  );
}

