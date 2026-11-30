import { View, Image, StyleSheet } from 'react-native';
import * as Linking from 'expo-linking';

import Text from './Text';
import Button from './Button';
import theme from '../theme';
import formatCount from '../utils/formatCount';

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.itemBackground,
    padding: 15,
  },
  topRow: {
    flexDirection: 'row',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 4,
  },
  info: {
    flexShrink: 1,
    marginLeft: 15,
    alignItems: 'flex-start',
  },
  description: {
    marginVertical: 5,
  },
  language: {
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    overflow: 'hidden',
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
  },
  stat: {
    alignItems: 'center',
  },
  button: {
    marginTop: 15,
  },
});

const Stat = ({ label, value }) => (
  <View style={styles.stat}>
    <Text fontWeight="bold">{formatCount(value)}</Text>
    <Text color="textSecondary">{label}</Text>
  </View>
);

const RepositoryItem = ({ repository, showGitHubButton }) => {
  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.topRow}>
        <Image style={styles.avatar} source={{ uri: repository.ownerAvatarUrl }} />
        <View style={styles.info}>
          <Text fontWeight="bold" fontSize="subheading">
            {repository.fullName}
          </Text>
          <Text color="textSecondary" style={styles.description}>
            {repository.description}
          </Text>
          <Text style={styles.language}>{repository.language}</Text>
        </View>
      </View>
      <View style={styles.stats}>
        <Stat label="Stars" value={repository.stargazersCount} />
        <Stat label="Forks" value={repository.forksCount} />
        <Stat label="Reviews" value={repository.reviewCount} />
        <Stat label="Rating" value={repository.ratingAverage} />
      </View>
      {showGitHubButton && (
        <Button
          style={styles.button}
          title="Open in GitHub"
          onPress={() => Linking.openURL(repository.url)}
        />
      )}
    </View>
  );
};

export default RepositoryItem;
