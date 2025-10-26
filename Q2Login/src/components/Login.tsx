import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from '../styles/style';
import { LoginModel } from '../models/login';

const Login = () => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loginData, setLoginData] = useState<LoginModel>();

  return (
    <SafeAreaView>
      <View style={styles.container}>
        <Text style={styles.title}>Login</Text>
        <TextInput
          placeholder="Phone"
          onChangeText={e => setPhone(e)}
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          onChangeText={e => setPassword(e)}
          style={styles.input}
        />
        <TouchableOpacity
          onPress={() => {
            setLoginData({
              phone,
              password,
            });
            setPhone('');
            setPassword('');
          }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Login;
