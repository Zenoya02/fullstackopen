import { View, StyleSheet } from 'react-native';
import { format } from 'date-fns';

import Text from './Text';
import theme from '../theme';

const RATING_SIZE = 46;

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.itemBackground,
    padding: 15,
  },
  row: {
    flexDirection: 'row',
  },
  rating: {
    width: RATING_SIZE,
    height: RATING_SIZE,
    borderRadius: RATING_SIZE / 2,
    borderWidth: 2,
    borderColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexShrink: 1,
    marginLeft: 15,
  },
  text: {
    marginTop: 5,
  },
});

// title is the reviewer's username in a repository's reviews and the
// repository's name in the user's own reviews
const ReviewItem = ({ review, title, children }) => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.rating}>
          <Text color="primary" fontWeight="bold" fontSize="subheading">
            {review.rating}
          </Text>
        </View>
        <View style={styles.content}>
          <Text fontWeight="bold">{title}</Text>
          <Text color="textSecondary">
            {format(new Date(review.createdAt), 'dd MMM yyyy')}
          </Text>
          {review.text ? <Text style={styles.text}>{review.text}</Text> : null}
        </View>
      </View>
      {children}
    </View>
  );
};

export default ReviewItem;
