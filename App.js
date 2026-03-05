import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import News from './components/News';

export default function App() {
  return (
    <News />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
