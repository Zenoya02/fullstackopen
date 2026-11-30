import { Pressable, StyleSheet } from 'react-native';
import { Link } from 'react-router-native';

import Text from './Text';
import theme from '../theme';

const styles = StyleSheet.create({
  tab: {
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  text: {
    color: theme.colors.appBarText,
  },
});

// a tab is a link to a route, or a plain button when onPress is given
const AppBarTab = ({ children, to, onPress }) => {
  const content = (
    <Text fontWeight="bold" fontSize="subheading" style={styles.text}>
      {children}
    </Text>
  );

  if (onPress) {
    return (
      <Pressable style={styles.tab} onPress={onPress}>
        {content}
      </Pressable>
    );
  }

  return (
    <Link to={to} component={Pressable} style={styles.tab}>
      {content}
    </Link>
  );
};

export default AppBarTab;
