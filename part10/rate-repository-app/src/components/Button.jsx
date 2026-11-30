import { Pressable, StyleSheet } from 'react-native';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
    padding: 14,
    alignItems: 'center',
  },
  danger: {
    backgroundColor: theme.colors.danger,
  },
});

const Button = ({ title, onPress, danger, style, ...props }) => {
  return (
    <Pressable
      style={[styles.button, danger && styles.danger, style]}
      onPress={onPress}
      {...props}
    >
      <Text color="white" fontWeight="bold">
        {title}
      </Text>
    </Pressable>
  );
};

export default Button;
