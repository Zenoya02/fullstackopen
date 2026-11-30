import { TextInput, View, StyleSheet } from 'react-native';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: 4,
    padding: 12,
    fontFamily: theme.fonts.main,
    fontSize: theme.fontSizes.subheading,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    marginTop: 5,
  },
});

// a text input for a field of a useFormik form, with its error shown below it
const FormField = ({ formik, name, ...props }) => {
  const showError = formik.touched[name] && formik.errors[name];

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, showError && styles.inputError]}
        value={formik.values[name]}
        onChangeText={formik.handleChange(name)}
        onBlur={formik.handleBlur(name)}
        {...props}
      />
      {showError && (
        <Text color="error" style={styles.errorText}>
          {formik.errors[name]}
        </Text>
      )}
    </View>
  );
};

export default FormField;
