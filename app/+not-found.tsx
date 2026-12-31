import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Not found' }} />
      <View style={styles.container}>
        <Text style={styles.title}>This page does not exist.</Text>
        <Link href="/" style={styles.link}>
          <Text style={styles.linkText}>Go to home</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#0A1220',
  },
  title: {
    fontSize: 22,
    fontFamily: 'Ubuntu-Bold',
    color: '#F3F7F5',
    textAlign: 'center',
  },
  link: {
    marginTop: 18,
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 999,
    backgroundColor: '#7DE8D1',
  },
  linkText: {
    fontSize: 16,
    fontFamily: 'Ubuntu-Medium',
    color: '#0A1220',
  },
});
