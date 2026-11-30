import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-native';
import * as yup from 'yup';

import Button from './Button';
import FormField from './FormField';
import Text from './Text';
import useSignIn from '../hooks/useSignIn';
import useSignUp from '../hooks/useSignUp';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.itemBackground,
    padding: 15,
  },
  error: {
    marginBottom: 10,
  },
});

const validationSchema = yup.object().shape({
  username: yup
    .string()
    .min(5, 'Username must be at least 5 characters')
    .max(30, 'Username must be at most 30 characters')
    .required('Username is required'),
  password: yup
    .string()
    .min(5, 'Password must be at least 5 characters')
    .max(50, 'Password must be at most 50 characters')
    .required('Password is required'),
  passwordConfirmation: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Passwords must match')
    .required('Password confirmation is required'),
});

export const SignUpContainer = ({ onSubmit, error }) => {
  const formik = useFormik({
    initialValues: { username: '', password: '', passwordConfirmation: '' },
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      {error && (
        <Text color="error" style={styles.error}>
          {error}
        </Text>
      )}
      <FormField formik={formik} name="username" placeholder="Username" />
      <FormField
        formik={formik}
        name="password"
        placeholder="Password"
        secureTextEntry
      />
      <FormField
        formik={formik}
        name="passwordConfirmation"
        placeholder="Password confirmation"
        secureTextEntry
      />
      <Button title="Sign up" onPress={formik.handleSubmit} />
    </View>
  );
};

const SignUp = () => {
  const [signUp] = useSignUp();
  const [signIn] = useSignIn();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const onSubmit = async ({ username, password }) => {
    try {
      await signUp({ username, password });
      await signIn({ username, password });
      navigate('/');
    } catch (e) {
      console.log(e);
      setError(e.message);
    }
  };

  return <SignUpContainer onSubmit={onSubmit} error={error} />;
};

export default SignUp;
