import { FlatList, View, StyleSheet, Alert, Platform } from 'react-native';
import { useMutation } from '@apollo/client/react';
import { useNavigate } from 'react-router-native';

import Button from './Button';
import ReviewItem from './ReviewItem';
import Text from './Text';
import useCurrentUser from '../hooks/useCurrentUser';
import { DELETE_REVIEW } from '../graphql/mutations';

const styles = StyleSheet.create({
  separator: {
    height: 10,
  },
  actions: {
    flexDirection: 'row',
    marginTop: 15,
    gap: 10,
  },
  action: {
    flexGrow: 1,
  },
});

const ItemSeparator = () => <View style={styles.separator} />;

// Alert.alert does not open a window in the Expo web preview
const confirm = (message, onConfirm) => {
  if (Platform.OS === 'web') {
    if (window.confirm(message)) {
      onConfirm();
    }
    return;
  }

  Alert.alert('Delete review', message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Delete', onPress: onConfirm },
  ]);
};

const MyReviews = () => {
  const { user, refetch } = useCurrentUser(true);
  const [deleteReview] = useMutation(DELETE_REVIEW);
  const navigate = useNavigate();

  if (!user) {
    return <Text>Loading reviews...</Text>;
  }

  const reviews = user.reviews.edges.map((edge) => edge.node);

  const handleDelete = (review) => {
    confirm('Are you sure you want to delete this review?', async () => {
      await deleteReview({ variables: { id: review.id } });
      refetch();
    });
  };

  return (
    <FlatList
      data={reviews}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={ItemSeparator}
      ListEmptyComponent={<Text>You have no reviews yet</Text>}
      renderItem={({ item }) => (
        <ReviewItem review={item} title={item.repository.fullName}>
          <View style={styles.actions}>
            <Button
              style={styles.action}
              title="View repository"
              onPress={() => navigate(`/repositories/${item.repositoryId}`)}
            />
            <Button
              style={styles.action}
              title="Delete review"
              danger
              onPress={() => handleDelete(item)}
            />
          </View>
        </ReviewItem>
      )}
    />
  );
};

export default MyReviews;
