import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import { useContext, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { AuthContext } from '../AuthContext';

const MOCK_USER = { email: 'testuser@fixezy.com', password: 'Fixezy@1234' };

export default function LoginScreen() {
    const scheme = useColorScheme();
    const { login } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const router = useRouter();

    const onSubmit = () => {
        if (email === MOCK_USER.email && password === MOCK_USER.password) {
            login();
            router.replace('/(tabs)');
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: Colors[scheme ?? 'light'].background }]}>
            <Text style={styles.title}>Welcome back</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                style={styles.input}
                placeholder="Password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <Pressable style={styles.button} onPress={onSubmit}>
                <Text style={styles.buttonText}>Log in</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 24, justifyContent: 'center' },
    title: { fontSize: 32, fontWeight: 'bold', marginBottom: 24 },
    input: {
        height: 48,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 12,
    },
    button: {
        height: 48,
        borderRadius: 8,
        backgroundColor: '#3478f6',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
    },
    buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
    error: { color: 'red', marginTop: 4 },
});
